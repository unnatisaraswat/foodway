import { User, Heart } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function ProfilePage() {
  const { user } = useAuth()
  const { favorites } = useFavorites()

  return (
    <div className="container-foodway py-12">
      <div className="card-foodway p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-tomato/10 text-tomato"><User className="h-7 w-7" /></div>
          <div><h1 className="font-display text-3xl font-bold">{user?.name}</h1><p className="text-charcoal/60">{user?.email}</p></div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-cream p-5"><Heart className="h-5 w-5 text-tomato" /><p className="mt-2 text-2xl font-bold">{favorites.length}</p><p className="text-sm text-charcoal/60">Saved stalls</p></div>
          <div className="rounded-3xl bg-cream p-5"><p className="mt-2 text-2xl font-bold capitalize">{user?.role}</p><p className="text-sm text-charcoal/60">Account role</p></div>
        </div>
      </div>
    </div>
  )
}
