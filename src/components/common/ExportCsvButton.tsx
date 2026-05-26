import { FiDownload } from 'react-icons/fi'
import type { PropertyRecord } from '../../types/property'
import { toCSV } from '../../utils/dataTransforms'

export const ExportCsvButton = ({ records }: { records: PropertyRecord[] }) => {
  const onExport = () => {
    const csv = toCSV(records)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'properties-export.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <button
      type="button"
      onClick={onExport}
      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
    >
      <FiDownload />
      Export CSV
    </button>
  )
}
