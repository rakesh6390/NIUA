import { FiAward } from 'react-icons/fi'
import type { CityCollectionPoint } from '../../types/property'
import { formatCurrency } from '../../utils/dataTransforms'

export const TopCityCard = ({ cityCollection }: { cityCollection: CityCollectionPoint[] }) => {
  const top = cityCollection[0]

  return (
    <div className="rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 p-5 text-white shadow-lg shadow-blue-600/25">
      <div className="flex items-center gap-2 text-blue-100">
        <FiAward />
        <p className="text-xs font-semibold tracking-wide uppercase">Top Performing City</p>
      </div>
      <h3 className="mt-3 text-2xl font-bold">{top?.city ?? 'N/A'}</h3>
      <p className="mt-1 text-sm text-blue-50">
        {top ? formatCurrency(top.collection) : 'No collection data'}
      </p>
    </div>
  )
}
