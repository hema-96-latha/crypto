// import { useState, useEffect, useCallback } from 'react'

// const BASE = 'https://api.coingecko.com/api/v3'

// export function useCryptoData() {
//   const [coins, setCoins] = useState([])
//   const [globalData, setGlobalData] = useState(null)
//   const [trending, setTrending] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)
//   const [lastUpdated, setLastUpdated] = useState(null)

//   const fetchAll = useCallback(async () => {
//     try {
//       setError(null)
//       const [coinsRes, globalRes, trendingRes] = await Promise.all([
//         fetch(
//           `${BASE}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=1h,24h,7d`
//         ),
//         fetch(`${BASE}/global`),
//         fetch(`${BASE}/search/trending`),
//       ])

//       if (!coinsRes.ok) throw new Error(`API error: ${coinsRes.status}`)

//       const [coinsData, globalData, trendingData] = await Promise.all([
//         coinsRes.json(),
//         globalRes.json(),
//         trendingRes.json(),
//       ])

//       setCoins(coinsData)
//       setGlobalData(globalData?.data || null)
//       setTrending(trendingData?.coins?.slice(0, 7) || [])
//       setLastUpdated(new Date())
//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     fetchAll()
//     const interval = setInterval(fetchAll, 60000) // refresh every 60s
//     return () => clearInterval(interval)
//   }, [fetchAll])

//   return { coins, globalData, trending, loading, error, lastUpdated, refetch: fetchAll }
// }

// export function useCoinDetail(coinId) {
//   const [detail, setDetail] = useState(null)
//   const [chartData, setChartData] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [days, setDays] = useState(7)

//   useEffect(() => {
//     if (!coinId) return
//     setLoading(true)

//     Promise.all([
//       fetch(`${BASE}/coins/${coinId}?localization=false&tickers=false&community_data=false&developer_data=false`),
//       fetch(`${BASE}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`),
//     ])
//       .then(([detailRes, chartRes]) => Promise.all([detailRes.json(), chartRes.json()]))
//       .then(([detailData, chartRaw]) => {
//         setDetail(detailData)
//         const formatted = (chartRaw.prices || []).map(([ts, price]) => ({
//           time: new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
//           price: parseFloat(price.toFixed(4)),
//           ts,
//         }))
//         setChartData(formatted)
//       })
//       .catch(console.error)
//       .finally(() => setLoading(false))
//   }, [coinId, days])

//   return { detail, chartData, loading, days, setDays }
// }

// import { useState, useEffect, useCallback } from 'react'

// const BASE = 'https://api.coingecko.com/api/v3'
// // const BASE = '/api'
// export function useCryptoData() {
//   const [coins, setCoins] = useState([])
//   const [globalData, setGlobalData] = useState(null)
//   const [trending, setTrending] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)
//   const [lastUpdated, setLastUpdated] = useState(null)

//   const fetchAll = useCallback(async () => {
//     try {
//       setError(null)

//       const [coinsRes, globalRes, trendingRes] = await Promise.all([
//         fetch(`${BASE}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=1h,24h,7d`),
//         fetch(`${BASE}/global`),
//         fetch(`${BASE}/search/trending`),
//       ])

//       // Rate limit check
//       if (coinsRes.status === 429) throw new Error('Rate limit exceeded. Please wait a moment.')
//       if (!coinsRes.ok) throw new Error(`API error: ${coinsRes.status}`)

//       const [coinsData, globalData, trendingData] = await Promise.all([
//         coinsRes.json(),
//         globalRes.json(),
//         trendingRes.json(),
//       ])

//       setCoins(coinsData)
//       setGlobalData(globalData?.data || null)
//       setTrending(trendingData?.coins?.slice(0, 7) || [])
//       setLastUpdated(new Date())

//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     fetchAll()
//     const interval = setInterval(fetchAll, 300000) // ✅ 5 mins
//     return () => clearInterval(interval)
//   }, [fetchAll])

//   return { coins, globalData, trending, loading, error, lastUpdated, refetch: fetchAll }
// }

// export function useCoinDetail(coinId) {
//   const [detail, setDetail] = useState(null)
//   const [chartData, setChartData] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [days, setDays] = useState(7)

//   useEffect(() => {
//     if (!coinId) return
//     setLoading(true)

//     Promise.all([
//       fetch(`${BASE}/coins/${coinId}?localization=false&tickers=false&community_data=false&developer_data=false`),
//       fetch(`${BASE}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`),
//     ])
//       .then(([detailRes, chartRes]) => Promise.all([detailRes.json(), chartRes.json()]))
//       .then(([detailData, chartRaw]) => {
//         setDetail(detailData)
//         const formatted = (chartRaw.prices || []).map(([ts, price]) => ({
//           time: new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
//           price: parseFloat(price.toFixed(4)),
//           ts,
//         }))
//         setChartData(formatted)
//       })
//       .catch(console.error)
//       .finally(() => setLoading(false))
//   }, [coinId, days])

//   return { detail, chartData, loading, days, setDays }
// }


// useCryptoData.js

import { useState, useEffect, useCallback } from 'react'

const BASE = 'https://api.coingecko.com/api/v3'

// ✅ Helper: delay between requests
const delay = (ms) => new Promise((res) => setTimeout(res, ms))

export function useCryptoData() {
  const [coins, setCoins] = useState([])
  const [globalData, setGlobalData] = useState(null)
  const [trending, setTrending] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchAll = useCallback(async () => {
    try {
      setError(null)

      // ✅ Request 1: Coins
      const coinsRes = await fetch(
        `${BASE}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=1h,24h,7d`
      )
      if (coinsRes.status === 429) throw new Error('Rate limit exceeded. Please wait a moment.')
      if (!coinsRes.ok) throw new Error(`API error: ${coinsRes.status}`)
      const coinsData = await coinsRes.json()
      setCoins(coinsData)

      await delay(1000) // ✅ 1s gap

      // ✅ Request 2: Global
      const globalRes = await fetch(`${BASE}/global`)
      if (globalRes.ok) {
        const globalJson = await globalRes.json()
        setGlobalData(globalJson?.data || null)
      }

      await delay(1000) // ✅ 1s gap

      // ✅ Request 3: Trending
      const trendingRes = await fetch(`${BASE}/search/trending`)
      if (trendingRes.ok) {
        const trendingJson = await trendingRes.json()
        setTrending(trendingJson?.coins?.slice(0, 7) || [])
      }

      setLastUpdated(new Date())

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
    const interval = setInterval(fetchAll, 300000) // 5 mins
    return () => clearInterval(interval)
  }, [fetchAll])

  return { coins, globalData, trending, loading, error, lastUpdated, refetch: fetchAll }
}

export function useCoinDetail(coinId) {
  const [detail, setDetail] = useState(null)
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)
  const [days, setDays] = useState(7)

  useEffect(() => {
    if (!coinId) return
    setLoading(true)

    const fetchDetail = async () => {
      try {
        // ✅ Request 1: Detail
        const detailRes = await fetch(
          `${BASE}/coins/${coinId}?localization=false&tickers=false&community_data=false&developer_data=false`
        )
        const detailData = await detailRes.json()
        setDetail(detailData)

        await delay(1000) // ✅ 1s gap

        // ✅ Request 2: Chart
        const chartRes = await fetch(
          `${BASE}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
        )
        const chartRaw = await chartRes.json()
        const formatted = (chartRaw.prices || []).map(([ts, price]) => ({
          time: new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          price: parseFloat(price.toFixed(4)),
          ts,
        }))
        setChartData(formatted)

      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchDetail()
  }, [coinId, days])

  return { detail, chartData, loading, days, setDays }
}