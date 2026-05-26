import type { PropertyRecord } from '../../types/property'
import { formatCurrency } from '../../utils/dataTransforms'
import { StatusBadge } from '../common/StatusBadge'

export const RecentRegistrationsTable = ({ records }: { records: PropertyRecord[] }) => {
  const recent = [...records]
    .sort(
      (a, b) =>
        new Date(b.registration_date).getTime() - new Date(a.registration_date).getTime(),
    )
    .slice(0, 10)

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Recent Registrations
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-950 dark:text-slate-400">
            <tr>
              <th className="px-5 py-3">Property ID</th>
              <th className="px-5 py-3">City</th>
              <th className="px-5 py-3">Owner</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Collection</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((record) => (
              <tr
                key={record.property_id}
                className="border-t border-slate-100 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
              >
                <td className="px-5 py-3 font-medium text-slate-800 dark:text-slate-100">
                  {record.property_id}
                </td>
                <td className="px-5 py-3">{record.tenant}</td>
                <td className="px-5 py-3">{record.owner_name}</td>
                <td className="px-5 py-3 text-slate-600 dark:text-slate-300">
                  {record.property_type}
                </td>
                <td className="px-5 py-3">
                  <StatusBadge status={record.status} />
                </td>
                <td className="px-5 py-3 font-medium">{formatCurrency(record.collection_inr)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
