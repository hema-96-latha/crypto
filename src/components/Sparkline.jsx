import { BarChart } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area } from 'recharts'

export function Sparkline({ data, positive }) {
  if (!data?.length) return <div className="h-10 w-24 rounded bg-muted/30" />

  const chartData = data.map((price) => ({ price }))
  const color = positive ? '#4ade80' : '#f87171'

  return (
    <div className="h-10 w-24">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
          <defs>
            <linearGradient id={`grad-${positive}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="price"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#grad-${positive})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
