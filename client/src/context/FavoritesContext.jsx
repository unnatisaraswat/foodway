import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from './AuthContext.jsx'
import apiClient from '../services/apiClient.js'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [favorites, setFavorites] = useState([])
  const [stalls, setStalls] = useState([])

  useEffect(() => {
    if (!isAuthenticated) {
      const local = JSON.parse(localStorage.getItem('foodway:favorites') ?? '[]')
      setFavorites(local)
      return
    }
    apiClient.get('/favorites')
      .then(({ data }) => {
        setFavorites(data.stallIds)
        setStalls(data.stalls)
      })
      .catch(() => {})
  }, [isAuthenticated])

  const value = useMemo(() => ({
    favorites, stalls,
    isFavorite: id => favorites.includes(id),
    async toggleFavorite(id) {
      const exists = favorites.includes(id)
      setFavorites(cur => exists ? cur.filter(x => x !== id) : [...cur, id])
      try {
        if (isAuthenticated) {
          if (exists) await apiClient.delete(`/favorites/${id}`)
          else await apiClient.post(`/favorites/${id}`)
        } else {
          localStorage.setItem('foodway:favorites', JSON.stringify(exists ? favorites.filter(x => x !== id) : [...favorites, id]))
        }
        toast.success(exists ? 'Removed from favorites' : 'Saved to favorites')
      } catch (error) {
        setFavorites(cur => exists ? [...cur, id] : cur.filter(x => x !== id))
        toast.error(error.message)
      }
    }
  }), [favorites, stalls, isAuthenticated])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export const useFavorites = () => useContext(FavoritesContext)
