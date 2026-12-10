import { useEffect, useState } from 'react'

import Sidebar from './components/Sidebar'
import Header from './components/Header'

import Home from './pages/Home'
import Coins from './pages/Coins'
import CoinDetail from './pages/CoinDetail'
import Login from './pages/Login'
import Favorites from './pages/Favorites'
import { FavoritesProvider } from './context/FavoritesProvider'

import { useCryptoSearch } from './hooks/useCryptoSearch'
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

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('criptoshark-theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

  function handleToggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    try {
      localStorage.setItem('criptoshark-theme', next)
    } catch {
      // sem armazenamento: o tema vale só nesta sessão
    }
  }

  const [view, setView] = useState('dashboard')
  const [selectedCoinId, setSelectedCoinId] = useState(null)

  useEffect(() => {
    let active = true

    async function loadSession() {
      try {
        const currentUser = await getCurrentUser()
        if (active) {
          setUser(currentUser)
        }
      } catch (err) {
        console.error('Erro ao verificar sessão:', err)
      } finally {
        if (active) {
          setCheckingSession(false)
        }
      }
    }

    loadSession()

    return () => {
      active = false
    }
  }, [])

  function handleSelectCoin(coinId) {
    setSelectedCoinId(coinId)
  }

  function handleGoHome() {
    setSelectedCoinId(null)
    setView('dashboard')
  }

  function handleNavigate(nextView) {
    setSelectedCoinId(null)
    setView(nextView)
  }

  function handleSearch(query) {
    setSelectedCoinId(null)
    setView('dashboard')
    search(query)
  }

  function handleAuthSuccess(loggedUser) {
    setUser(loggedUser)
  }

  async function handleLogout() {
    await logout()
    setUser(null)
    setSelectedCoinId(null)
    setView('dashboard')
  }

  if (checkingSession) {
    return (
      <div className="flex h-screen items-center justify-center bg-(--app-bg) text-slate-300">
        Verificando sessão...
      </div>
    )
  }

  if (!user) {
    return (
      <Login
        onLogin={handleAuthSuccess}
        onSuccess={handleAuthSuccess}
      />
    )
  }

  return (
    <FavoritesProvider key={user.email}>
    <div className={`flex h-screen bg-(--app-bg) ${theme === 'light' ? 'theme-light' : ''}`}>
      <Sidebar
        coins={coins}
        selectedCoinId={selectedCoinId}
        onSelectCoin={handleSelectCoin}
        onGoHome={handleGoHome}
        onNavigate={handleNavigate}
        currentView={view}
        onSearch={handleSearch}
        searching={loading}
        user={user}
        onLogout={handleLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onSearch={handleSearch}
          disabled={loading}
          user={user}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main className="flex-1 overflow-y-auto">
          {selectedCoinId === null && view === 'dashboard' && (
            <Home
              coins={coins}
              loading={loading}
              error={error}
              searched={searched}
              onSelectCoin={handleSelectCoin}
            />
          )}

          {selectedCoinId === null && view === 'criptomoedas' && (
            <Coins onSelectCoin={handleSelectCoin} />
          )}

          {selectedCoinId === null && view === 'favoritos' && (
            <Favorites onSelectCoin={handleSelectCoin} />
          )}

          {selectedCoinId === null && view === 'comparar' && (
            <div className="p-8 text-white">
              <h1 className="text-3xl font-bold">Comparar</h1>

              <p className="mt-3 text-slate-400">
                Funcionalidade em desenvolvimento.
              </p>
            </div>
          )}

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
    </FavoritesProvider>
  )
}