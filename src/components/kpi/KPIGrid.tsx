import { FiCheckCircle, FiDollarSign, FiHome, FiXCircle } from 'react-icons/fi'
import type { KPIData } from '../../types/property'
import { formatCurrency } from '../../utils/dataTransforms'
import { KPICard } from './KPICard'

export const KPIGrid = ({ kpis }: { kpis: KPIData }) => (
  <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <KPICard
      title="Total Properties Registered"
      value={kpis.totalRegistered.toLocaleString('en-IN')}
      icon={<FiHome className="text-lg text-blue-600" />}
      accent="bg-blue-500/10"
    />
    <KPICard
      title="Total Properties Approved"
      value={kpis.totalApproved.toLocaleString('en-IN')}
      icon={<FiCheckCircle className="text-lg text-emerald-600" />}
      accent="bg-emerald-500/10"
    />
    <KPICard
      title="Total Properties Rejected"
      value={kpis.totalRejected.toLocaleString('en-IN')}
      icon={<FiXCircle className="text-lg text-rose-600" />}
      accent="bg-rose-500/10"
    />
    <KPICard
      title="Total Collection (₹)"
      value={formatCurrency(kpis.totalCollection)}
      icon={<FiDollarSign className="text-lg text-violet-600" />}
      accent="bg-violet-500/10"
    />
  </section>
)
