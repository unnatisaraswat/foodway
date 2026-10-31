import { Heart } from 'lucide-react'
import StallCard from '../components/StallCard.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function FavoritesPage() {
  const { stalls } = useFavorites()
  const { isAuthenticated } = useAuth()

  return (
    <div className="container-foodway py-12">
      <h1 className="section-title">Your Favorites</h1>
      <p className="mt-2 text-charcoal/65">{isAuthenticated ? 'Favorites are saved to your FoodWay account.' : 'Login to sync favorites across devices. Guest favorites are stored locally.'}</p>
      {stalls.length === 0 ? (
        <div className="mt-12 rounded-4xl border border-dashed border-charcoal/15 bg-white p-14 text-center"><Heart className="mx-auto h-10 w-10 text-tomato" /><h2 className="mt-4 font-display text-2xl font-bold">No favorites yet</h2></div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{stalls.map(s => <StallCard key={s._id} stall={s} />)}</div>
      )}
    </div>
  )
}
