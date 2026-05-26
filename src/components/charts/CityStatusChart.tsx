import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { CityStatusPoint } from '../../types/property'
import { ChartCard } from './ChartCard'

export const CityStatusChart = ({ data }: { data: CityStatusPoint[] }) => (
  <ChartCard title="Approved vs Rejected vs Pending" className="col-span-full">
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="city" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
        <Legend />
        <Bar dataKey="Approved" fill="#22C55E" radius={[4, 4, 0, 0]} />
        <Bar dataKey="Rejected" fill="#EF4444" radius={[4, 4, 0, 0]} />
        <Bar dataKey="Pending" fill="#F59E0B" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
)
