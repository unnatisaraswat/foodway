import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, MapPin, ArrowRight, Store } from 'lucide-react'
import StallCard from '../components/StallCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { getStalls } from '../services/stallService.js'

const categories = ['Chaat','Momos','Rolls','Dosa','Chole Bhature','Sweets','Beverages']

export default function HomePage() {
  const [stalls, setStalls] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getStalls({ limit: 6, sort: 'rating' })
      .then(data => setStalls(data.stalls))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cream via-ivory to-white" />
        <div className="container-foodway grid items-center gap-12 py-16 lg:grid-cols-2">
          <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}}>
            <span className="inline-flex items-center gap-2 rounded-full border border-tomato/20 bg-tomato/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-tomato"><MapPin className="h-3.5 w-3.5" />Street food discovery</span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">Find the Flavors <span className="text-tomato">Your City Hides.</span></h1>
            <p className="mt-5 max-w-xl text-lg text-charcoal/70">Discover local street-food stalls, explore menus, check locations, and navigate to your next favorite bite.</p>
            <form className="mt-8 flex flex-col gap-3 sm:flex-row" onSubmit={e => e.preventDefault()}>
              <div className="relative flex-1"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" /><input className="input-foodway pl-11" placeholder="Search momos, chaat, rolls, or an area" /></div>
              <Link to="/explore" className="btn-primary">Explore Food<ArrowRight className="h-4 w-4" /></Link>
            </form>
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map(c => <Link key={c} to={`/explore?category=${encodeURIComponent(c)}`} className="rounded-full border border-charcoal/10 bg-white px-4 py-2 text-sm hover:border-tomato hover:text-tomato">{c}</Link>)}
            </div>
          </motion.div>
          <motion.div initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}}>
            <img src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80" alt="Indian street food" className="h-[420px] w-full rounded-4xl object-cover shadow-card" />
          </motion.div>
        </div>
      </section>

      <section className="container-foodway py-16">
        <SectionHeading eyebrow="Top rated" title="What the city is craving" description="Live results from FoodWay’s approved stall listings." />
        {error && <p className="mt-6 rounded-2xl bg-cream p-4 text-sm text-tomato">{error}</p>}
        {loading ? <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{[...Array(6)].map((_,i) => <div key={i} className="card-foodway p-4"><div className="skeleton h-40 w-full" /><div className="skeleton mt-4 h-5 w-2/3" /></div>)}</div>
        : <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{stalls.map(s => <StallCard key={s._id} stall={s} />)}</div>}
      </section>

      <section className="container-foodway pb-20">
        <div className="rounded-4xl bg-charcoal p-10 text-ivory sm:p-14">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Run a street-food stall?</h2>
          <p className="mt-4 max-w-xl text-ivory/70">Create your FoodWay listing, publish your menu, and help customers find you.</p>
          <Link to="/register" className="btn-primary mt-8"><Store className="h-4 w-4" />List your stall</Link>
        </div>
      </section>
    </div>
  )
}
