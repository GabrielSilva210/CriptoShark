import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Home from './pages/Home'
import Coins from './pages/Coins'
import CoinDetail from './pages/CoinDetail'
import { useCryptoSearch } from './hooks/useCryptoSearch'

export default function App() {
  const { coins, loading, error, searched, search } = useCryptoSearch()
  const [selectedCoinId, setSelectedCoinId] = useState(null)
  const [view, setView] = useState('dashboard')

  // só troca de tela para as que já existem
  function handleNavigate(id) {
    if (id === 'dashboard' || id === 'criptomoedas') {
      setSelectedCoinId(null)
      setView(id)
    }
  }

  // buscar mostra os resultados no Home, então volta pro dashboard
  function handleSearch(query) {
    setView('dashboard')
    search(query)
  }

  return (
    <div className="flex h-screen bg-[#0f1c2e]">
      <Sidebar
        coins={coins}
        selectedCoinId={selectedCoinId}
        onSelectCoin={setSelectedCoinId}
        onGoHome={() => handleNavigate('dashboard')}
        onNavigate={handleNavigate}
        currentView={view}
        onSearch={handleSearch}
        searching={loading}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onSearch={handleSearch} disabled={loading} />

        <main className="flex-1 overflow-y-auto">
          <div hidden={selectedCoinId !== null || view !== 'dashboard'}>
            <Home
              coins={coins}
              loading={loading}
              error={error}
              searched={searched}
              onSelectCoin={setSelectedCoinId}
            />
          </div>

          {selectedCoinId === null && view === 'criptomoedas' && (
            <Coins onSelectCoin={setSelectedCoinId} />
          )}

          {selectedCoinId && (
            <CoinDetail
              key={selectedCoinId}
              coinId={selectedCoinId}
              onBack={() => setSelectedCoinId(null)}
            />
          )}
        </main>
      </div>
    </div>
  )
}