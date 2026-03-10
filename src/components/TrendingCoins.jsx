import { Flame } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { formatCurrency } from '@/lib/utils'

export function TrendingCoins({ trending, loading, onSelectCoin }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-orange-400" />
          Trending
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-1">
        {loading
          ? [...Array(7)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 py-2">
                <Skeleton className="w-6 h-6 rounded-full" />
                <div className="flex-1 space-y-1">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-3 w-10" />
                </div>
                <Skeleton className="h-3 w-12" />
              </div>
            ))
          : trending.map((item, i) => {
              const coin = item.item
              const isPos = coin.data?.price_change_percentage_24h?.usd >= 0
              return (
                <button
                  key={coin.id}
                  onClick={() => onSelectCoin({ id: coin.id, name: coin.name, symbol: coin.symbol, image: coin.thumb, market_cap_rank: coin.market_cap_rank })}
                  className="w-full flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-primary/5 transition-colors text-left group"
                >
                  <span className="text-xs text-muted-foreground font-mono w-4 shrink-0">{i + 1}</span>
                  <img src={coin.thumb} alt={coin.name} className="w-6 h-6 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                      {coin.name}
                    </p>
                    <p className="text-xs text-muted-foreground font-mono uppercase">{coin.symbol}</p>
                  </div>
                  {coin.data?.price_change_percentage_24h?.usd !== undefined && (
                    <span className={`text-xs font-mono ${isPos ? 'text-green-400' : 'text-red-400'} shrink-0`}>
                      {isPos ? '+' : ''}{coin.data.price_change_percentage_24h.usd.toFixed(2)}%
                    </span>
                  )}
                </button>
              )
            })}
      </CardContent>
    </Card>
  )
}
