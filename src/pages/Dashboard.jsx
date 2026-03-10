import { useState } from 'react'
import { useCryptoData } from '@/hooks/useCryptoData'
import { Header } from '@/components/Header'
import { TickerTape } from '@/components/TickerTape'
import { GlobalStats } from '@/components/GlobalStats'
import { CoinTable } from '@/components/CoinTable'
import { CoinDetail } from '@/components/CoinDetail'
import { TrendingCoins } from '@/components/TrendingCoins'
import { MarketOverview } from '@/components/MarketOverview'
import { ErrorState } from '@/components/ErrorState'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

export function Dashboard() {
  const { coins, globalData, trending, loading, error, lastUpdated, refetch } = useCryptoData()
  const [selectedCoin, setSelectedCoin] = useState(null)

  return (
    <div className="min-h-screen flex flex-col">
      <Header lastUpdated={lastUpdated} onRefresh={refetch} loading={loading} />
      <TickerTape coins={coins} />

      <main className="flex-1 max-w-[1600px] mx-auto w-full px-4 sm:px-6 py-6 space-y-6">
        {/* Page title */}
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Market <span className="text-primary glow-text">Overview</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-mono">
            Real-time data from CoinGecko API · Auto-refreshes every 60s
          </p>
        </div>

        {error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : (
          <>
            {/* Global stats */}
            <GlobalStats data={globalData} loading={loading} />

            {/* Main content */}
            <div className="flex flex-col xl:flex-row gap-6">
              {/* Left: main table */}
              <div className="flex-1 min-w-0 space-y-6">
                <Tabs defaultValue="all">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-semibold text-foreground">Top Cryptocurrencies</h2>
                    <TabsList>
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="gainers">Gainers</TabsTrigger>
                      <TabsTrigger value="losers">Losers</TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="all">
                    <CoinTable coins={coins} loading={loading} onSelectCoin={setSelectedCoin} />
                  </TabsContent>
                  <TabsContent value="gainers">
                    <CoinTable
                      coins={coins.filter(c => c.price_change_percentage_24h > 0).sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)}
                      loading={loading}
                      onSelectCoin={setSelectedCoin}
                    />
                  </TabsContent>
                  <TabsContent value="losers">
                    <CoinTable
                      coins={coins.filter(c => c.price_change_percentage_24h < 0).sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)}
                      loading={loading}
                      onSelectCoin={setSelectedCoin}
                    />
                  </TabsContent>
                </Tabs>
              </div>

              {/* Right sidebar */}
              <div className="xl:w-72 space-y-4">
                <TrendingCoins trending={trending} loading={loading} onSelectCoin={setSelectedCoin} />
                <MarketOverview coins={coins} loading={loading} />
              </div>
            </div>
          </>
        )}
      </main>

      {/* Coin detail modal */}
      {selectedCoin && (
        <CoinDetail coin={selectedCoin} onClose={() => setSelectedCoin(null)} />
      )}
    </div>
  )
}
