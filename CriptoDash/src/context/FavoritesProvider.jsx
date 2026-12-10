import { useCallback, useEffect, useMemo, useState } from 'react'
import { addFavorite, getFavorites, removeFavorite } from '../services/favorites'
import { FavoritesContext } from './favoritesContext'

// Deve ficar dentro da área logada. Use key={user.email} no Provider para
// recarregar do zero quando trocar de usuário.
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    getFavorites()
      .then((list) => {
        if (active) setFavorites(list)
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const toggleFavorite = useCallback(
    async (coinId) => {
      const wasFavorite = favorites.includes(coinId)

      // atualização otimista: a estrela muda na hora
      setFavorites((prev) =>
        wasFavorite ? prev.filter((id) => id !== coinId) : [...prev, coinId],
      )
      setError(null)

      try {
        const saved = wasFavorite
          ? await removeFavorite(coinId)
          : await addFavorite(coinId)
        setFavorites(saved) // fonte da verdade: o que o servidor guardou
      } catch (err) {
        // desfaz se o servidor recusar
        setFavorites((prev) =>
          wasFavorite
            ? prev.includes(coinId) ? prev : [...prev, coinId]
            : prev.filter((id) => id !== coinId),
        )
        setError(err.message)
      }
    },
    [favorites],
  )

  const value = useMemo(
    () => ({
      favorites,
      loading,
      error,
      isFavorite: (coinId) => favorites.includes(coinId),
      toggleFavorite,
    }),
    [favorites, loading, error, toggleFavorite],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
