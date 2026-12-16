import { useEffect, useState } from 'react'

import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'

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

  const [menuOpen, setMenuOpen] = useState(false)
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 1023px)').matches)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1023px)')
    const update = () => { setCompact(media.matches); setMenuOpen(false) }
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const close = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', close)
    document.getElementById('mobile-menu-close')?.focus()
    return () => {
      window.removeEventListener('keydown', close)
      document.getElementById('mobile-menu-trigger')?.focus()
    }
  }, [menuOpen])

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
    setMenuOpen(false)
    setSelectedCoinId(coinId)
  }

  function handleGoHome() {
    setMenuOpen(false)
    setSelectedCoinId(null)
    setView('dashboard')
  }

  function handleNavigate(nextView) {
    setMenuOpen(false)
    setSelectedCoinId(null)
    setView(nextView)
  }

  function handleSearch(query) {
    setMenuOpen(false)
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
    <div className={`flex h-screen max-lg:h-dvh bg-(--app-bg) ${theme === 'light' ? 'theme-light' : ''}`}>
      {compact && menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setMenuOpen(false)} aria-hidden="true" />
      )}
      <div id="mobile-navigation" inert={compact && !menuOpen ? true : undefined}
        role={compact ? 'dialog' : undefined} aria-modal={compact && menuOpen ? true : undefined}
        aria-label={compact ? 'Menu de navegação' : undefined}
        className={`lg:contents max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 max-lg:w-[min(320px,85vw)] max-lg:transition-transform max-lg:motion-reduce:transition-none ${menuOpen ? 'max-lg:translate-x-0' : 'max-lg:-translate-x-full max-lg:invisible'}`}>
      <Sidebar
        onCloseMenu={() => setMenuOpen(false)}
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
      </div>

      <div inert={compact && menuOpen ? true : undefined} className="flex min-w-0 flex-1 flex-col">
        <Header
          onOpenMenu={() => setMenuOpen(true)}
          menuOpen={menuOpen}
          onSearch={handleSearch}
          disabled={loading}
          user={user}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main className="flex-1 overflow-y-auto max-lg:min-h-0 max-lg:overflow-x-hidden">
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
            <div className="p-8 max-lg:p-4 text-white">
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
