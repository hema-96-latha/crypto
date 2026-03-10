import { useState } from 'react'
import { ChevronUp, ChevronDown, Star, Search } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Sparkline } from '@/components/Sparkline'
import { formatCurrency, formatPercent, formatNumber, cn } from '@/lib/utils'

function PctCell({ value }) {
  if (value === null || value === undefined) return <span className="text-muted-foreground font-mono text-sm">—</span>
  const pos = value >= 0
  return (
    <span className={`font-mono text-sm flex items-center gap-0.5 ${pos ? 'text-green-400' : 'text-red-400'}`}>
      {pos ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      {Math.abs(value).toFixed(2)}%
    </span>
  )
}

function MarketCapBar({ value, max }) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-sm text-foreground w-20 text-right shrink-0">
        {formatCurrency(value, true)}
      </span>
      <div className="hidden lg:block w-16 h-1 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-primary/50"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

function SkeletonRow() {
  return (
    <tr className="border-b border-border/30">
      {[...Array(8)].map((_, i) => (
        <td key={i} className="px-4 py-3">
          <Skeleton className="h-4 w-full max-w-[80px]" />
        </td>
      ))}
    </tr>
  )
}

export function CoinTable({ coins, loading, onSelectCoin }) {
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState('market_cap_rank')
  const [sortDir, setSortDir] = useState('asc')
  const [watchlist, setWatchlist] = useState(new Set())

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir(key === 'market_cap_rank' ? 'asc' : 'desc') }
  }

  const toggleWatch = (e, id) => {
    e.stopPropagation()
    setWatchlist(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const filtered = coins
    .filter(c =>
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const va = a[sortKey] ?? 0
      const vb = b[sortKey] ?? 0
      return sortDir === 'asc' ? va - vb : vb - va
    })

  const maxMcap = coins[0]?.market_cap || 1

  const cols = [
    { key: 'market_cap_rank', label: '#', sortable: true },
    { key: 'name', label: 'Name', sortable: false },
    { key: 'current_price', label: 'Price', sortable: true },
    { key: 'price_change_percentage_1h_in_currency', label: '1h %', sortable: true },
    { key: 'price_change_percentage_24h', label: '24h %', sortable: true },
    { key: 'price_change_percentage_7d_in_currency', label: '7d %', sortable: true },
    { key: 'market_cap', label: 'Market Cap', sortable: true },
    { key: 'total_volume', label: '24h Volume', sortable: true },
    { key: 'sparkline', label: '7d Chart', sortable: false },
  ]

  function SortIcon({ col }) {
    if (!col.sortable) return null
    if (sortKey !== col.key) return <ChevronUp className="w-3 h-3 opacity-20" />
    return sortDir === 'asc'
      ? <ChevronUp className="w-3 h-3 text-primary" />
      : <ChevronDown className="w-3 h-3 text-primary" />
  }

  return (
    <Card className="overflow-hidden">
      {/* Search */}
      <div className="p-4 border-b border-border/50">
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search coins..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-muted/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 font-mono"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="w-10 px-4 py-3" />
              {cols.map(col => (
                <th
                  key={col.key}
                  onClick={() => col.sortable && toggleSort(col.key)}
                  className={cn(
                    'px-4 py-3 text-left text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider whitespace-nowrap',
                    col.sortable && 'cursor-pointer hover:text-foreground select-none'
                  )}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    <SortIcon col={col} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading
              ? [...Array(10)].map((_, i) => <SkeletonRow key={i} />)
              : filtered.map((coin, idx) => {
                  const isPos24 = coin.price_change_percentage_24h >= 0
                  const watched = watchlist.has(coin.id)
                  return (
                    <tr
                      key={coin.id}
                      onClick={() => onSelectCoin(coin)}
                      className="border-b border-border/20 hover:bg-primary/5 cursor-pointer transition-colors"
                      style={{ animationDelay: `${idx * 30}ms`, animation: 'fade-up 0.3s ease forwards' }}
                    >
                      {/* Star */}
                      <td className="px-4 py-3">
                        <button
                          onClick={(e) => toggleWatch(e, coin.id)}
                          className={`transition-colors ${watched ? 'text-yellow-400' : 'text-muted-foreground hover:text-yellow-400'}`}
                        >
                          <Star className="w-3.5 h-3.5" fill={watched ? 'currentColor' : 'none'} />
                        </button>
                      </td>

                      {/* Rank */}
                      <td className="px-4 py-3">
                        <span className="text-muted-foreground font-mono text-sm">{coin.market_cap_rank}</span>
                      </td>

                      {/* Name */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={coin.image} alt={coin.name} className="w-7 h-7 rounded-full" />
                          <div>
                            <p className="text-sm font-semibold text-foreground leading-tight">{coin.name}</p>
                            <p className="text-xs text-muted-foreground font-mono uppercase">{coin.symbol}</p>
                          </div>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="px-4 py-3">
                        <span className="font-mono text-sm font-semibold text-foreground">
                          {formatCurrency(coin.current_price)}
                        </span>
                      </td>

                      {/* 1h */}
                      <td className="px-4 py-3">
                        <PctCell value={coin.price_change_percentage_1h_in_currency} />
                      </td>

                      {/* 24h */}
                      <td className="px-4 py-3">
                        <PctCell value={coin.price_change_percentage_24h} />
                      </td>

                      {/* 7d */}
                      <td className="px-4 py-3">
                        <PctCell value={coin.price_change_percentage_7d_in_currency} />
                      </td>

                      {/* Market Cap */}
                      <td className="px-4 py-3">
                        <MarketCapBar value={coin.market_cap} max={maxMcap} />
                      </td>

                      {/* Volume */}
                      <td className="px-4 py-3">
                        <span className="font-mono text-sm text-muted-foreground">
                          {formatCurrency(coin.total_volume, true)}
                        </span>
                      </td>

                      {/* Sparkline */}
                      <td className="px-4 py-3">
                        <Sparkline
                          data={coin.sparkline_in_7d?.price}
                          positive={isPos24}
                        />
                      </td>
                    </tr>
                  )
                })}
          </tbody>
        </table>

        {!loading && filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <Search className="w-8 h-8 mx-auto mb-3 opacity-30" />
            <p>No coins found for "{search}"</p>
          </div>
        )}
      </div>
    </Card>
  )
}
