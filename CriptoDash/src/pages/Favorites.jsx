import { useEffect, useState } from 'react'
import { useFavorites } from '../hooks/useFavorites'
import { getCoinsMarketsBrl } from '../services/coingecko'
import { StarIcon } from '../components/icons'

export default function Favorites({ onSelectCoin }) {
  const { favorites, loading: loadingFavorites, error, toggleFavorite } = useFavorites()
  const [markets, setMarkets] = useState({})
  const [failed, setFailed] = useState(null) // { key, message }

  // só busca as moedas que ainda não temos (remover não refaz a busca)
  const missingKey = favorites.filter((id) => !markets[id]).join(',')

  const loadingMarkets = Boolean(missingKey) && failed?.key !== missingKey
  const marketsError = failed?.key === missingKey ? failed.message : null

  useEffect(() => {
    if (!missingKey) return

    let ignore = false

    getCoinsMarketsBrl(missingKey.split(','))
      .then((list) => {
        if (ignore) return
        setMarkets((prev) => ({
          ...prev,
          ...Object.fromEntries(list.map((coin) => [coin.id, coin])),
        }))
      })
      .catch((err) => {
        if (!ignore) setFailed({ key: missingKey, message: err.message })
      })

    return () => {
      ignore = true
    }
  }, [missingKey])

  const coins = favorites.map((id) => markets[id]).filter(Boolean)

  return (
    <div className="p-8 max-lg:p-4">
      <h1 className="mb-6 text-3xl font-bold max-lg:text-2xl text-white">Favoritos</h1>

      {(loadingFavorites || loadingMarkets) && coins.length === 0 && (
        <p className="text-slate-400">Carregando...</p>
      )}
      {error && <p className="mb-4 text-red-400">{error}</p>}
      {marketsError && <p className="mb-4 text-red-400">{marketsError}</p>}

      {!loadingFavorites && favorites.length === 0 && (
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-8 max-lg:p-4 text-center">
          <StarIcon className="mx-auto mb-3 h-8 w-8 text-slate-500" />
          <p className="text-slate-300">Você ainda não tem favoritos.</p>
          <p className="mt-1 text-sm text-slate-500">
            Clique na estrela de uma criptomoeda para salvá-la aqui.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {coins.map((coin) => {
          const change = coin.price_change_percentage_24h ?? 0
          return (
            <div
              key={coin.id}
              className="flex items-center gap-4 max-lg:gap-2 rounded-xl border border-white/10 bg-(--app-card) p-4 transition hover:border-blue-400/50 hover:bg-white/5"
            >
              <button
                type="button"
                onClick={() => onSelectCoin(coin.id)}
                className="flex flex-1 cursor-pointer items-center gap-4 max-lg:gap-2 text-left"
              >
                <img src={coin.image} alt="" className="h-10 w-10 max-lg:shrink-0" />
                <div className="flex-1 max-lg:min-w-0 max-lg:break-words">
                  <p className="font-semibold text-white">{coin.name}</p>
                  <p className="text-xs uppercase text-slate-400">{coin.symbol}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">
                    R$ {coin.current_price.toLocaleString('pt-BR')}
                  </p>
                  <p className={change >= 0 ? 'text-emerald-400' : 'text-red-400'}>
                    {change.toFixed(2)}%
                  </p>
                </div>
              </button>

              <button
                type="button"
                aria-label="Remover dos favoritos"
                onClick={() => toggleFavorite(coin.id)}
                className="cursor-pointer text-amber-400 hover:text-slate-400"
              >
                <StarIcon className="h-5 w-5 fill-amber-400" />
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
