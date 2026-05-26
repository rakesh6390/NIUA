import { useMemo } from 'react'
import { CityCollectionChart } from '../components/charts/CityCollectionChart'
import { CityDistributionChart } from '../components/charts/CityDistributionChart'
import { CityStatusChart } from '../components/charts/CityStatusChart'
import { ChatAssistant } from '../components/chat/ChatAssistant'
import { EmptyState } from '../components/common/EmptyState'
import { ExportCsvButton } from '../components/common/ExportCsvButton'
import { LoadingState } from '../components/common/LoadingState'
import { AIInsightsCard } from '../components/dashboard/AIInsightsCard'
import { FilterBar } from '../components/dashboard/FilterBar'
import { RecentRegistrationsTable } from '../components/dashboard/RecentRegistrationsTable'
import { TopCityCard } from '../components/dashboard/TopCityCard'
import { KPIGrid } from '../components/kpi/KPIGrid'
import { useChartsData } from '../hooks/useChartsData'
import { useDashboardContext } from '../hooks/useDashboardContext'
import { useKPIData } from '../hooks/useKPIData'

export const DashboardPage = () => {
  const {
    records,
    filteredRecords,
    selectedCity,
    searchTerm,
    setSelectedCity,
    setSearchTerm,
    loading,
    error,
  } = useDashboardContext()

  const kpis = useKPIData(filteredRecords)
  const charts = useChartsData(filteredRecords)
  const hasData = useMemo(() => filteredRecords.length > 0, [filteredRecords.length])

  if (loading) return <LoadingState />
  if (error) return <EmptyState title="Data Load Failed" description={error} />

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Live Analytics</p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Property Tax Dashboard
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {records.length.toLocaleString('en-IN')} records loaded · Filter: {selectedCity}
          </p>
        </div>
        <ExportCsvButton records={filteredRecords} />
      </div>

      <FilterBar
        selectedCity={selectedCity}
        searchTerm={searchTerm}
        onCityChange={setSelectedCity}
        onSearchChange={setSearchTerm}
      />

      {!hasData ? (
        <EmptyState
          title="No matching records"
          description="Try changing the city filter or search term."
        />
      ) : (
        <>
          <KPIGrid kpis={kpis} />

          <section className="grid gap-4 lg:grid-cols-3">
            <TopCityCard cityCollection={charts.cityCollection} />
            <AIInsightsCard records={filteredRecords} />
            <div className="lg:col-span-1">
              <ChatAssistant records={filteredRecords} />
            </div>
          </section>

          <section className="grid gap-4 xl:grid-cols-2">
            <CityCollectionChart data={charts.cityCollection} />
            <CityDistributionChart data={charts.cityDistribution} />
          </section>

          <CityStatusChart data={charts.cityWiseStatus} />

          <RecentRegistrationsTable records={filteredRecords} />
        </>
      )}
    </div>
  )
}
