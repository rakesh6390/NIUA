import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { fetchProperties } from '../services/propertiesService'
import type { PropertyRecord } from '../types/property'
import { ALL_CITIES_OPTION } from '../constants/cities'
import { useFilteredData } from '../hooks/useFilteredData'
import { DashboardContext } from './dashboardContextStore'

export const DashboardProvider = ({ children }: { children: ReactNode }) => {
  const [records, setRecords] = useState<PropertyRecord[]>([])
  const [selectedCity, setSelectedCity] = useState(ALL_CITIES_OPTION)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const data = await fetchProperties()
        if (!data.length) {
          setError('No valid records found in properties.json.')
          return
        }
        setRecords(data)
      } catch {
        setError('Failed to load properties.json from public folder.')
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [])

  const filteredRecords = useFilteredData(records, selectedCity, searchTerm)

  const value = useMemo(
    () => ({
      records,
      filteredRecords,
      selectedCity,
      searchTerm,
      loading,
      error,
      setSelectedCity,
      setSearchTerm,
    }),
    [records, filteredRecords, selectedCity, searchTerm, loading, error],
  )

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}
