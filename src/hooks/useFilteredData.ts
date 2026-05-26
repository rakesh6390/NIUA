import { useMemo } from 'react'
import type { PropertyRecord } from '../types/property'
import { ALL_CITIES_OPTION } from '../constants/cities'

export const useFilteredData = (
  records: PropertyRecord[],
  selectedCity: string,
  searchTerm: string,
): PropertyRecord[] =>
  useMemo(() => {
    const cityFiltered =
      selectedCity === ALL_CITIES_OPTION
        ? records
        : records.filter((record) => record.tenant === selectedCity)

    const query = searchTerm.trim().toLowerCase()
    if (!query) return cityFiltered

    return cityFiltered.filter((record) => {
      return (
        record.property_id.toLowerCase().includes(query) ||
        record.owner_name.toLowerCase().includes(query) ||
        record.address.toLowerCase().includes(query) ||
        record.ward.toLowerCase().includes(query)
      )
    })
  }, [records, searchTerm, selectedCity])
