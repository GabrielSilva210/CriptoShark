import { useState, useEffect } from 'react'
import { getCoinsMarkets } from '../services/coingecko'

export function useCoinsMarkets(coins) {
    const [markets, setMarkets] = useState({})
    const key = coins.map((coin) => coin.id).join(',')

    useEffect(() => {
        if (!key) return

        let ignore = false

        getCoinsMarkets(key.split(','))
            .then((list) => {
                if (ignore) return
                setMarkets(Object.fromEntries(list.map((coin) => [coin.id, coin])))
            })
            .catch(() => {
            })

        return () => {
            ignore = true
        }
    }, [key])

    return markets
}