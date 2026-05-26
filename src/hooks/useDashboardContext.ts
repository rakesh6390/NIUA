import { useContext } from 'react'
import { DashboardContext } from '../context/dashboardContextStore'

export const useDashboardContext = () => {
  const context = useContext(DashboardContext)
  if (!context) throw new Error('useDashboardContext must be used inside DashboardProvider.')
  return context
}
