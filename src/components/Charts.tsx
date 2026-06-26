import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
} from 'recharts'
import type { ChartDataPoint } from '@/types'

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4']

interface PieChartCardProps {
  title: string
  data: ChartDataPoint[]
}

export function PieChartCard({ title, data }: PieChartCardProps) {
  return (
    <div className="card p-6">
      <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={2}
            dataKey="value"
            nameKey="name"
            animationBegin={0}
            animationDuration={800}
            aria-label={title}
          >
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={entry.color ?? COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => Number(value).toLocaleString('en-IN')}
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              fontSize: '13px',
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

interface BarChartCardProps {
  title: string
  data: { name: string; [key: string]: string | number }[]
  bars: { key: string; color: string; name: string }[]
}

export function BarChartCard({ title, data, bars }: BarChartCardProps) {
  return (
    <div className="card p-6">
      <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
          <Tooltip
            formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`}
            contentStyle={{ borderRadius: '12px', fontSize: '13px' }}
          />
          <Legend />
          {bars.map((bar) => (
            <Bar key={bar.key} dataKey={bar.key} fill={bar.color} name={bar.name} radius={[4, 4, 0, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

interface LineChartCardProps {
  title: string
  data: { name: string; [key: string]: string | number }[]
  lines: { key: string; color: string; name: string }[]
}

export function LineChartCard({ title, data, lines }: LineChartCardProps) {
  return (
    <div className="card p-6">
      <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
          <Tooltip
            formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`}
            contentStyle={{ borderRadius: '12px', fontSize: '13px' }}
          />
          <Legend />
          {lines.map((line) => (
            <Line
              key={line.key}
              type="monotone"
              dataKey={line.key}
              stroke={line.color}
              name={line.name}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
