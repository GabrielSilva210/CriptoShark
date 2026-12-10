
import { useState } from 'react'

import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Home from './pages/Home'
import Coins from './pages/Coins'
import CoinDetail from './pages/CoinDetail'
import Login from './pages/Login'

import { useCryptoSearch } from './hooks/useCryptoSearch'
import Login from './pages/Login'
import { getCurrentUser, logout } from './services/auth'

export default function App() {
  const {
    coins,
    loading,
    error,
    searched,
    search
  } = useCryptoSearch()

  const [user, setUser] = useState(null)
  const [checkingSession, setCheckingSession] = useState(true)

  const [view, setView] = useState('dashboard')
  const [selectedCoinId, setSelectedCoinId] = useState(null)

  return (
    <div className="flex h-screen bg-[#0f1c2e]">

      <Sidebar
        coins={coins}
        selectedCoinId={selectedCoinId}
        onSelectCoin={handleSelectCoin}
        onGoHome={handleGoHome}
        onNavigate={handleNavigate}
        currentView={view}
        onSearch={handleSearch}
        searching={loading}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onSearch={search} disabled={loading} />

        <main className="flex-1 overflow-y-auto">

          {/* Dashboard */}
          {selectedCoinId === null && view === 'dashboard' && (
            <Home
              coins={coins}
              loading={loading}
              error={error}
              searched={searched}
              onSelectCoin={handleSelectCoin}
            />
          )}

          {/* Lista de criptomoedas */}
          {selectedCoinId === null && view === 'criptomoedas' && (
            <Coins
              onSelectCoin={handleSelectCoin}
            />
          )}

          {/* Favoritos e comparação */}
          {selectedCoinId === null &&
            (view === 'favoritos' || view === 'comparar') && (
              <div className="p-8 text-white">
                <h1 className="text-3xl font-bold">
                  {view === 'favoritos' ? 'Favoritos' : 'Comparar'}
                </h1>

                <p className="mt-3 text-slate-400">
                  Funcionalidade em desenvolvimento.
                </p>
              </div>
            )}

          {/* Detalhes da criptomoeda */}
          {selectedCoinId !== null && (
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
