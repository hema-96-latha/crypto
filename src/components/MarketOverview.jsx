import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  Tooltip, Cell
} from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { formatCurrency } from '@/lib/utils'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="glass rounded-lg p-3 text-xs font-mono border border-primary/30">
      <p className="font-bold text-foreground mb-1">{d.name}</p>
      <p className="text-muted-foreground">MCap: <span className="text-primary">{formatCurrency(d.market_cap, true)}</span></p>
      <p className={d.change >= 0 ? 'text-green-400' : 'text-red-400'}>
        24h: {d.change >= 0 ? '+' : ''}{d.change?.toFixed(2)}%
      </p>
    </div>
  )
}

export function MarketOverview({ coins, loading }) {
  const data = coins.slice(0, 10).map(c => ({
    name: c.name,
    symbol: c.symbol.toUpperCase(),
    market_cap: c.market_cap,
    change: c.price_change_percentage_24h,
    value: parseFloat((c.market_cap / 1e9).toFixed(2)),
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top 10 by Market Cap (Billion $)</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-52 w-full" />
        ) : (
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
              <XAxis
                dataKey="symbol"
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={v => `$${v}B`}
                width={52}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--primary) / 0.05)' }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {data.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.change >= 0 ? '#22c55e' : '#ef4444'}
                    fillOpacity={0.7 + (i === 0 ? 0.3 : 0)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
