import { X, ExternalLink, TrendingUp, TrendingDown } from 'lucide-react'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  Tooltip, CartesianGrid
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { useCoinDetail } from '@/hooks/useCryptoData'
import { formatCurrency, formatPercent, formatNumber } from '@/lib/utils'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass rounded-lg p-3 text-xs font-mono border border-primary/30">
      <p className="text-muted-foreground mb-1">{payload[0]?.payload?.time}</p>
      <p className="text-primary font-bold">{formatCurrency(payload[0]?.value)}</p>
    </div>
  )
}

function StatRow({ label, value, highlight }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border/30 last:border-0">
      <span className="text-xs text-muted-foreground uppercase tracking-wide">{label}</span>
      <span className={`text-sm font-mono font-medium ${highlight || 'text-foreground'}`}>{value}</span>
    </div>
  )
}

export function CoinDetail({ coin, onClose }) {
  const { detail, chartData, loading, days, setDays } = useCoinDetail(coin?.id)
  const isPositive = coin?.price_change_percentage_24h >= 0
  const color = isPositive ? '#4ade80' : '#f87171'

  if (!coin) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
======
      {/* Panel */}
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass rounded-2xl border border-border shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 glass border-b border-border/50 p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={coin.image} alt={coin.name} className="w-10 h-10 rounded-full" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-foreground">{coin.name}</h2>
                <Badge variant="outline" className="uppercase">{coin.symbol}</Badge>
                <Badge variant="secondary">#{coin.market_cap_rank}</Badge>
              </div>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xl font-bold font-mono text-foreground">
                  {formatCurrency(coin.current_price)}
                </span>
                <span className={`text-sm font-mono flex items-center gap-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                  {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {formatPercent(coin.price_change_percentage_24h)}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-lg hover:bg-muted"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Chart */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Price Chart</CardTitle>
                <Tabs value={String(days)} onValueChange={v => setDays(Number(v))}>
                  <TabsList>
                    <TabsTrigger value="1">1D</TabsTrigger>
                    <TabsTrigger value="7">7D</TabsTrigger>
                    <TabsTrigger value="30">30D</TabsTrigger>
                    <TabsTrigger value="90">90D</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              {loading || !chartData.length ? (
                <Skeleton className="h-52 w-full" />
              ) : (
                <ResponsiveContainer width="100%" height={210}>
                  <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                    <defs>
                      <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={color} stopOpacity={0.25} />
                        <stop offset="95%" stopColor={color} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.4} />
                    <XAxis
                      dataKey="time"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                      tickLine={false}
                      axisLine={false}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={v => formatCurrency(v, true)}
                      width={70}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke={color}
                      strokeWidth={2}
                      fill="url(#priceGrad)"
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          {/* Stats grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <CardHeader><CardTitle>Market Data</CardTitle></CardHeader>
              <CardContent className="pt-0">
                <StatRow label="Market Cap" value={formatCurrency(coin.market_cap, true)} />
                <StatRow label="24h Volume" value={formatCurrency(coin.total_volume, true)} />
                <StatRow label="Circulating Supply" value={`${formatNumber(coin.circulating_supply)} ${coin.symbol?.toUpperCase()}`} />
                <StatRow label="Max Supply" value={coin.max_supply ? `${formatNumber(coin.max_supply)} ${coin.symbol?.toUpperCase()}` : '∞'} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Price Range</CardTitle></CardHeader>
              <CardContent className="pt-0">
                <StatRow label="24h High" value={formatCurrency(coin.high_24h)} highlight="text-green-400" />
                <StatRow label="24h Low" value={formatCurrency(coin.low_24h)} highlight="text-red-400" />
                <StatRow label="ATH" value={formatCurrency(coin.ath)} />
                <StatRow
                  label="ATH Change"
                  value={formatPercent(coin.ath_change_percentage)}
                  highlight={coin.ath_change_percentage >= 0 ? 'text-green-400' : 'text-red-400'}
                />
              </CardContent>
            </Card>
          </div>

          {/* Description */}
          {detail?.description?.en && (
            <Card>
              <CardHeader><CardTitle>About {coin.name}</CardTitle></CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
                  {detail.description.en.replace(/<[^>]*>/g, '')}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
