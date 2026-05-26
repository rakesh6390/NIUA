import { STATUS_COLORS } from '../../constants/ui'
import type { PropertyStatus } from '../../types/property'

export const StatusBadge = ({ status }: { status: PropertyStatus }) => (
  <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_COLORS[status]}`}>
    {status}
  </span>
)
