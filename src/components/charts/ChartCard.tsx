import type { ReactNode } from 'react'

interface ChartCardProps {
  title: string
  children: ReactNode
  className?: string
}

export const ChartCard = ({ title, children, className = '' }: ChartCardProps) => (
  <div
    className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}
  >
    <h3 className="mb-4 text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
    <div className="h-[280px] w-full">{children}</div>
  </div>
)
