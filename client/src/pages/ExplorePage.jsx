import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, LayoutGrid, List, RotateCcw } from 'lucide-react'
import StallCard from '../components/StallCard.jsx'
import useDebounce from '../hooks/useDebounce.js'
import { getStalls } from '../services/stallService.js'

const categories = ['All','Chaat','Momos','Rolls','Dosa','Chole Bhature','Sweets','Beverages']
const sorts = ['popularity','rating','price','distance']

export default function ExplorePage() {
  const [params, setParams] = useSearchParams()
  const [view, setView] = useState('grid')
  const [stalls, setStalls] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const query = useDebounce(params.get('q') ?? '')
  const category = params.get('category') ?? 'All'
  const sort = params.get('sort') ?? 'popularity'
  const price = params.get('price') ?? 'all'
  const rating = params.get('rating') ?? 0

  const requestParams = useMemo(() => ({
    q: query || undefined, category: category === 'All' ? undefined : category,
    sort, priceRange: price === 'all' ? undefined : price,
    minRating: rating || undefined, limit: 24
  }), [query, category, sort, price, rating])

  useEffect(() => {
    setLoading(true)
    getStalls(requestParams)
      .then(data => { setStalls(data.stalls); setError('') })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [requestParams])

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next)
  }

  return (
    <div className="container-foodway py-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div><h1 className="section-title">Explore Food</h1><p className="mt-2 text-charcoal/65">Search and filter live FoodWay stall listings.</p></div>
        <div className="flex gap-2">
          <button onClick={() => setView('grid')} className={`rounded-full p-2.5 ${view==='grid'?'bg-charcoal text-ivory':'border border-charcoal/10'}`}><LayoutGrid className="h-4 w-4" /></button>
          <button onClick={() => setView('list')} className={`rounded-full p-2.5 ${view==='list'?'bg-charcoal text-ivory':'border border-charcoal/10'}`}><List className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="mt-8 card-foodway grid gap-4 p-5 md:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" /><input defaultValue={params.get('q') ?? ''} onChange={e => set('q',e.target.value)} className="input-foodway pl-11" placeholder="Search dish, stall, or area" /></div>
        <select value={category} onChange={e => set('category',e.target.value)} className="input-foodway">{categories.map(c => <option key={c}>{c}</option>)}</select>
        <select value={price} onChange={e => set('price',e.target.value)} className="input-foodway"><option value="all">Any price</option><option value="budget">Budget</option><option value="moderate">Moderate</option><option value="premium">Premium</option></select>
        <select value={rating} onChange={e => set('rating',e.target.value)} className="input-foodway">{[0,3,4,4.5].map(r => <option key={r} value={r}>{r?`${r}+ rating`:'Any rating'}</option>)}</select>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <select value={sort} onChange={e => set('sort',e.target.value)} className="input-foodway !w-auto">{sorts.map(s => <option key={s} value={s}>Sort: {s}</option>)}</select>
        <button onClick={() => setParams(new URLSearchParams())} className="btn-secondary !px-4 !py-2"><RotateCcw className="h-4 w-4" />Clear filters</button>
        <p className="text-sm text-charcoal/60">{loading ? 'Loading…' : `${stalls.length} stalls found`}</p>
      </div>

      {error && <p className="mt-8 rounded-2xl bg-cream p-4 text-sm text-tomato">{error}</p>}
      {loading ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{[...Array(6)].map((_,i) => <div key={i} className="card-foodway p-4"><div className="skeleton h-40 w-full" /><div className="skeleton mt-4 h-5 w-2/3" /></div>)}</div>
      ) : stalls.length === 0 ? (
        <div className="mt-12 rounded-4xl border border-dashed border-charcoal/15 bg-white p-14 text-center"><h2 className="font-display text-2xl font-bold">No stalls found</h2><p className="mt-2 text-charcoal/60">Try broader filters or clear your search.</p></div>
      ) : (
        <div className={`mt-8 gap-6 ${view==='grid'?'grid md:grid-cols-2 lg:grid-cols-3':'flex flex-col'}`}>{stalls.map(s => <StallCard key={s._id} stall={s} />)}</div>
      )}
    </div>
  )
}
