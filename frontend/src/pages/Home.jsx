import CoinList from '../components/coins/CoinList'
import Hero from '../components/dashboard/Hero'
import MarketOverview from '../components/dashboard/MarketOverview'

function Home({ coins, loading, error, searched, onSelectCoin }) {
  return (
    <div className="min-h-full bg-(--app-bg) text-white">
      <Hero />
      <div className="mx-auto max-w-5xl px-6 py-8 max-lg:px-4 max-lg:py-5">
        <section>
          {loading && (
            <p className="text-slate-400">Buscando...</p>
          )}

          {error && (
            <p className="text-red-500">{error}</p>
          )}

          {!loading && !error && searched && coins.length === 0 && (
            <p className="text-slate-400">
              Nenhuma criptomoeda encontrada.
            </p>
          )}

          {!loading && coins.length > 0 && (
            <CoinList
              coins={coins}
              onSelect={onSelectCoin}
            />
          )}
        </section>

      </div>

      <div className="mx-auto max-w-7xl px-6 pb-10 max-lg:px-4">
        <MarketOverview onSelectCoin={onSelectCoin} />
      </div>
    </div>
  )
}

export default Home
