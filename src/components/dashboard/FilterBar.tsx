import { FiFilter, FiSearch } from 'react-icons/fi'
import { CITY_OPTIONS } from '../../constants/cities'

interface FilterBarProps {
  selectedCity: string
  searchTerm: string
  onCityChange: (value: string) => void
  onSearchChange: (value: string) => void
}

export const FilterBar = ({
  selectedCity,
  searchTerm,
  onCityChange,
  onSearchChange,
}: FilterBarProps) => (
  <div className="flex flex-1 flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row dark:border-slate-800 dark:bg-slate-900">
    <label className="relative min-w-[200px] flex-1 sm:max-w-xs">
      <FiFilter className="pointer-events-none absolute left-3 top-2.5 text-slate-400" />
      <select
        value={selectedCity}
        onChange={(event) => onCityChange(event.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-3 pl-9 text-sm font-medium focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950"
      >
        {CITY_OPTIONS.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </label>
    <label className="relative flex-[2]">
      <FiSearch className="pointer-events-none absolute left-3 top-2.5 text-slate-400" />
      <input
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by owner, property ID, address..."
        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-3 pl-9 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950"
      />
    </label>
  </div>
)
