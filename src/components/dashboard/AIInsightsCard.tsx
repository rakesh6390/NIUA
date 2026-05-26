import { FiZap } from 'react-icons/fi'
import type { PropertyRecord } from '../../types/property'
import { getCityWiseCollection, getStatusCounts } from '../../utils/dataTransforms'

export const AIInsightsCard = ({ records }: { records: PropertyRecord[] }) => {
  const collections = getCityWiseCollection(records)
  const statuses = getStatusCounts(records)
  const top = collections[0]
  const approvalRate = records.length ? ((statuses.Approved / records.length) * 100).toFixed(1) : '0'

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2">
        <FiZap className="text-amber-500" />
        <h3 className="text-sm font-semibold">AI Insights Snapshot</h3>
      </div>
      <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
        <li className="flex justify-between gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
          <span>Highest collection</span>
          <span className="font-medium text-slate-900 dark:text-white">{top?.city ?? 'N/A'}</span>
        </li>
        <li className="flex justify-between gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
          <span>Pending properties</span>
          <span className="font-medium">{statuses.Pending.toLocaleString('en-IN')}</span>
        </li>
        <li className="flex justify-between gap-2">
          <span>Approval ratio</span>
          <span className="font-medium">{approvalRate}%</span>
        </li>
      </ul>
    </div>
  )
}
