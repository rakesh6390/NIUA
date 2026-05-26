import { FiInbox } from 'react-icons/fi'

interface EmptyStateProps {
  title: string
  description: string
}

export const EmptyState = ({ title, description }: EmptyStateProps) => (
  <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
    <FiInbox className="mb-3 text-3xl text-slate-400" />
    <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
    <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
  </div>
)
