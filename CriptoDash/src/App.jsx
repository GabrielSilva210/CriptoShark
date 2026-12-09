
import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Home from './pages/Home'
import CoinDetail from './pages/CoinDetail'
import { useCryptoSearch } from './hooks/useCryptoSearch'
import Login from './pages/Login'
import { getCurrentUser, logout } from './services/auth'

export default function App() {
  const { coins, loading, error, searched, search } = useCryptoSearch()

  const [selectedCoinId, setSelectedCoinId] = useState(null)
  const [user, setUser] = useState(null)
  const [checkingSession, setCheckingSession] = useState(true)

  // Ao abrir/recarregar a página, pergunta ao back se a sessão ainda é válida
  useEffect(() => {
    let active = true

    getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser)
      })
      .catch(() => {})
      .finally(() => {
        if (active) setCheckingSession(false)
      })

    return () => {
      active = false
    }
  }, [])

  async function handleLogout() {
    try {
      await logout()
    } catch {
      // mesmo se falhar, volta para a tela de login
    }
    setUser(null)
    setSelectedCoinId(null)
  }

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0f1c2e] text-slate-400">
        Carregando...
      </div>
    )
  }

  // Se não estiver autenticado, mostra o login
  if (!user) {
    return <Login onLogin={setUser} />
  }

  // Dashboard original
  return (
    <div className="flex h-screen bg-[#0f1c2e]">
      <Sidebar
        coins={coins}
        selectedCoinId={selectedCoinId}
        onSelectCoin={setSelectedCoinId}
        onGoHome={() => setSelectedCoinId(null)}
        onSearch={search}
        searching={loading}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onSearch={search}
          disabled={loading}
          user={user}
          onLogout={handleLogout}
        />

        <main className="flex-1 overflow-y-auto">

          <div hidden={selectedCoinId !== null}>
            <Home
              coins={coins}
              loading={loading}
              error={error}
              searched={searched}
              onSelectCoin={setSelectedCoinId}
            />
          </div>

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
