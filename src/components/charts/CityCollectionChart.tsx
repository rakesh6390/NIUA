import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { CityCollectionPoint } from '../../types/property'
import { formatCurrency } from '../../utils/dataTransforms'
import { ChartCard } from './ChartCard'

export const CityCollectionChart = ({ data }: { data: CityCollectionPoint[] }) => (
  <ChartCard title="Total Collection Per City">
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="city" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip
          formatter={(value) =>
            typeof value === 'number' ? formatCurrency(value) : String(value ?? '')
          }
          contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }}
        />
        <Bar dataKey="collection" fill="#2563EB" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
)
