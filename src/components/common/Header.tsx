import { FiBarChart2 } from 'react-icons/fi'
import { DarkModeToggle } from './DarkModeToggle'

export const Header = () => (
  <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
          <FiBarChart2 className="text-lg" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight sm:text-xl">
            UPYOG Property Tax Analytics
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Multi-tenant dashboard · 10 Indian cities
          </p>
        </div>
      </div>
      <DarkModeToggle />
    </div>
  </header>
)
