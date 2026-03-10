import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency, formatPercent } from '@/lib/utils'

export function TickerTape({ coins }) {
  if (!coins?.length) return null

  const items = [...coins.slice(0, 20), ...coins.slice(0, 20)] // duplicate for seamless loop

  return (
    <div className="border-b border-border/50 bg-card/30 overflow-hidden">
      <div
        className="flex whitespace-nowrap"
        style={{ animation: 'ticker 40s linear infinite' }}
      >
        {items.map((coin, i) => {
          const change = coin.price_change_percentage_24h
          const isPositive = change >= 0
          return (
            <div
              key={`${coin.id}-${i}`}
              className="inline-flex items-center gap-2 px-6 py-2 border-r border-border/30"
            >
              <img src={coin.image} alt={coin.name} className="w-4 h-4 rounded-full" />
              <span className="text-xs font-mono font-semibold text-foreground uppercase">
                {coin.symbol}
              </span>
              <span className="text-xs font-mono text-muted-foreground">
                {formatCurrency(coin.current_price)}
              </span>
              <span className={`text-xs font-mono flex items-center gap-0.5 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {formatPercent(change)}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
