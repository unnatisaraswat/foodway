import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Menu, X, MapPin, Heart, Compass, LogIn, User, LogOut, Store, Shield } from 'lucide-react'
import FoodWayLogo from '../components/FoodWayLogo.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const nav = [
  {name:'Explore',to:'/explore',icon:Compass},
  {name:'Map',to:'/map',icon:MapPin},
  {name:'Favorites',to:'/favorites',icon:Heart}
]

export default function AppLayout() {
  const [open,setOpen] = useState(false)
  const { user, isAuthenticated, isVendor, isAdmin, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() { await logout(); navigate('/') }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-charcoal/5 bg-ivory/90 backdrop-blur">
        <div className="container-foodway flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-2"><FoodWayLogo className="h-9 w-9" /><span className="font-display text-xl font-bold">FoodWay</span></Link>
          <nav className="hidden gap-1 md:flex">
            {nav.map(({name,to,icon:Icon}) => (
              <NavLink key={name} to={to} className={({isActive}) => `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${isActive?'bg-charcoal text-ivory':'text-charcoal/70 hover:bg-cream'}`}><Icon className="h-4 w-4" />{name}</NavLink>
            ))}
            {isVendor && <Link to="/vendor" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-charcoal/70 hover:bg-cream"><Store className="h-4 w-4" />Vendor</Link>}
            {isAdmin && <Link to="/admin" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-charcoal/70 hover:bg-cream"><Shield className="h-4 w-4" />Admin</Link>}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="btn-secondary"><User className="h-4 w-4" />{user?.name?.split(' ')[0]}</Link>
                <button onClick={handleLogout} className="btn-secondary"><LogOut className="h-4 w-4" />Logout</button>
              </>
            ) : <Link to="/login" className="btn-secondary"><LogIn className="h-4 w-4" />Login</Link>}
          </div>
          <button onClick={() => setOpen(v=>!v)} className="rounded-full border border-charcoal/10 p-2 md:hidden"><Menu className="h-5 w-5" /></button>
        </div>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="bg-charcoal py-10 text-ivory">
        <div className="container-foodway flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2"><FoodWayLogo className="h-8 w-8" /><span className="font-display text-lg font-bold">FoodWay</span></div>
          <p className="text-sm text-ivory/70">Your City. Your Cravings. One Map.</p>
        </div>
      </footer>
    </div>
  )
}
