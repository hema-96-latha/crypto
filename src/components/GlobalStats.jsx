import { DollarSign, BarChart2, Droplets, TrendingUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { formatCurrency, formatPercent } from '@/lib/utils'

function StatCard({ icon: Icon, label, value, sub, positive, loading }) {
  return (
    <Card className="card-hover">
      <CardContent className="p-4 flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
          {loading ? (
            <Skeleton className="h-5 w-24 mb-1" />
          ) : (
            <p className="text-base font-bold font-mono text-foreground truncate">{value}</p>
          )}
          {sub && !loading && (
            <p className={`text-xs font-mono mt-0.5 ${positive ? 'text-green-400' : 'text-red-400'}`}>
              {sub}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export function GlobalStats({ data, loading }) {
  const mcap = data?.total_market_cap?.usd
  const vol = data?.total_volume?.usd
  const btcDom = data?.market_cap_percentage?.btc
  const mcapChange = data?.market_cap_change_percentage_24h_usd

  const fmt = (v) => {
    if (!v) return '—'
    if (v >= 1e12) return `$${(v / 1e12).toFixed(2)}T`
    if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`
    return `$${(v / 1e6).toFixed(2)}M`
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <StatCard
        icon={DollarSign}
        label="Total Market Cap"
        value={fmt(mcap)}
        sub={mcapChange !== undefined ? formatPercent(mcapChange) + ' 24h' : null}
        positive={mcapChange >= 0}
        loading={loading}
      />
      <StatCard
        icon={BarChart2}
        label="24h Volume"
        value={fmt(vol)}
        loading={loading}
      />
      <StatCard
        icon={TrendingUp}
        label="BTC Dominance"
        value={btcDom ? `${btcDom.toFixed(1)}%` : '—'}
        loading={loading}
      />
      <StatCard
        icon={Droplets}
        label="Active Coins"
        value={data?.active_cryptocurrencies?.toLocaleString() ?? '—'}
        loading={loading}
      />
    </div>
  )
}
