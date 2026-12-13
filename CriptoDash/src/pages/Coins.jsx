import { useTopCoins } from '../hooks/useTopCoins'

export default function Coins({ onSelectCoin }) {
      const { coins, loading, error } = useTopCoins()

  if (loading) return <p className="p-8 max-lg:p-4 text-slate-400">Carregando...</p>
  if (error) return <p className="p-8 max-lg:p-4 text-red-400">Erro ao carregar moedas.</p>

  return (
    <div className="p-8 max-lg:p-4">
      <h1 className="mb-6 text-3xl font-bold max-lg:text-2xl text-white">Criptomoedas</h1>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {coins.map((coin) => {
          const change = coin.price_change_percentage_24h ?? 0
          return (
            <button
              key={coin.id}
              type="button"
              onClick={() => onSelectCoin(coin.id)}
              className="flex items-center gap-4 max-lg:gap-2 rounded-xl border border-white/10 bg-(--app-card) p-4 text-left transition hover:border-blue-400/50 hover:bg-white/5"
            >
              <img src={coin.image} alt={coin.name} className="h-10 w-10 max-lg:shrink-0" />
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
          )
        })}
      </div>
    </div>
  )
}
