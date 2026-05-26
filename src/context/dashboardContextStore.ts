import { createContext } from 'react'
import type { PropertyRecord } from '../types/property'

export interface DashboardContextValue {
  records: PropertyRecord[]
  filteredRecords: PropertyRecord[]
  selectedCity: string
  searchTerm: string
  loading: boolean
  error: string | null
  setSelectedCity: (city: string) => void
  setSearchTerm: (value: string) => void
}

export const DashboardContext = createContext<DashboardContextValue | undefined>(undefined)
