import type {
  CityCollectionPoint,
  CityDistributionPoint,
  CityStatusPoint,
  KPIData,
  PropertyRecord,
  PropertyStatus,
} from '../types/property'

export const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)

export const getTotalCollection = (records: PropertyRecord[]): number =>
  records.reduce((sum, record) => sum + (record.collection_inr || 0), 0)

const isPropertyStatus = (status: string): status is PropertyStatus =>
  status === 'Approved' || status === 'Rejected' || status === 'Pending'

export const getStatusCounts = (records: PropertyRecord[]): Record<PropertyStatus, number> => {
  return records.reduce<Record<PropertyStatus, number>>(
    (acc, record) => {
      if (isPropertyStatus(record.status)) acc[record.status] += 1
      return acc
    },
    { Approved: 0, Rejected: 0, Pending: 0 },
  )
}

export const calculateKPIs = (records: PropertyRecord[]): KPIData => {
  const statusCounts = getStatusCounts(records)
  return {
    totalRegistered: records.length,
    totalApproved: statusCounts.Approved,
    totalRejected: statusCounts.Rejected,
    totalCollection: getTotalCollection(records),
  }
}

export const getCityWiseCollection = (records: PropertyRecord[]): CityCollectionPoint[] => {
  const map = new Map<string, number>()
  records.forEach((record) => {
    map.set(record.tenant, (map.get(record.tenant) ?? 0) + record.collection_inr)
  })
  return [...map.entries()]
    .map(([city, collection]) => ({ city, collection }))
    .sort((a, b) => b.collection - a.collection)
}

export const getCityDistribution = (records: PropertyRecord[]): CityDistributionPoint[] => {
  const map = new Map<string, number>()
  records.forEach((record) => {
    map.set(record.tenant, (map.get(record.tenant) ?? 0) + 1)
  })
  return [...map.entries()].map(([city, count]) => ({ city, count }))
}

export const getCityWiseStatus = (records: PropertyRecord[]): CityStatusPoint[] => {
  const map = new Map<string, CityStatusPoint>()
  records.forEach((record) => {
    const existing = map.get(record.tenant) ?? {
      city: record.tenant,
      Approved: 0,
      Rejected: 0,
      Pending: 0,
    }
    if (isPropertyStatus(record.status)) existing[record.status] += 1
    map.set(record.tenant, existing)
  })
  return [...map.values()]
}

export const summarizeForAI = (records: PropertyRecord[]): string => {
  const cityCollections = getCityWiseCollection(records)
  const cityStatuses = getCityWiseStatus(records)
  const lines = cityCollections.map((item) => {
    const status = cityStatuses.find((entry) => entry.city === item.city)
    return `${item.city}: collection INR ${Math.round(item.collection)}, Approved=${status?.Approved ?? 0}, Rejected=${status?.Rejected ?? 0}, Pending=${status?.Pending ?? 0}`
  })
  return `Dataset snapshot:\n${lines.join('\n')}\nTotal records=${records.length}`
}

export const toCSV = (records: PropertyRecord[]): string => {
  if (!records.length) return ''
  const headers = Object.keys(records[0])
  const rows = records.map((record) =>
    headers.map((header) => JSON.stringify(record[header as keyof PropertyRecord] ?? '')).join(','),
  )
  return [headers.join(','), ...rows].join('\n')
}
