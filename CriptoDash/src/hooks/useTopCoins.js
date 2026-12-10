
import { useState, useEffect } from 'react'
import { getTopMarketsBrl } from '../services/coingecko'

export function useTopCoins() {
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    getTopMarketsBrl()
      .then((list) => {
        if (!ignore) setCoins(list.slice(0, 50))
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [])

  return { coins, loading, error }
}
