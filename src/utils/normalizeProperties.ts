import type { PropertyRecord, PropertyStatus } from '../types/property'

const VALID_STATUS: PropertyStatus[] = ['Approved', 'Rejected', 'Pending']

export const normalizeProperty = (raw: Partial<PropertyRecord>): PropertyRecord | null => {
  if (!raw.property_id || !raw.tenant) return null

  const status = VALID_STATUS.includes(raw.status as PropertyStatus)
    ? (raw.status as PropertyStatus)
    : 'Pending'

  return {
    property_id: String(raw.property_id),
    tenant: String(raw.tenant),
    owner_name: String(raw.owner_name ?? 'Unknown'),
    property_type: (raw.property_type as PropertyRecord['property_type']) ?? 'Residential',
    ward: String(raw.ward ?? 'N/A'),
    area_sqft: Number(raw.area_sqft) || 0,
    status,
    annual_tax_inr: Number(raw.annual_tax_inr) || 0,
    collection_inr: Number(raw.collection_inr) || 0,
    registration_date: String(raw.registration_date ?? '2020-01-01'),
    floor_count: Number(raw.floor_count) || 1,
    address: String(raw.address ?? ''),
  }
}

export const normalizeProperties = (rows: Partial<PropertyRecord>[]): PropertyRecord[] =>
  rows.map(normalizeProperty).filter((row): row is PropertyRecord => row !== null)
