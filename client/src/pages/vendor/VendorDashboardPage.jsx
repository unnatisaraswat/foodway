import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Store } from 'lucide-react'
import { getMyStalls } from '../../services/vendorService.js'

export default function VendorDashboardPage() {
  const [stalls, setStalls] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMyStalls().then(data => setStalls(data.stalls)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="container-foodway py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="section-title">Vendor Dashboard</h1><p className="mt-2 text-charcoal/65">Manage your stalls, menus, and availability.</p></div>
        <Link to="/vendor/stalls/new" className="btn-primary"><Plus className="h-4 w-4" />New stall</Link>
      </div>

      {loading ? <div className="mt-10 skeleton h-40 w-full" /> : stalls.length === 0 ? (
        <div className="mt-10 card-foodway p-14 text-center"><Store className="mx-auto h-10 w-10 text-tomato" /><h2 className="mt-4 font-display text-2xl font-bold">No stalls yet</h2><p className="mt-2 text-charcoal/60">Create your first FoodWay listing.</p></div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stalls.map(stall => (
            <article key={stall._id} className="card-foodway p-6">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${stall.status==='approved'?'bg-sage text-white':'bg-cream text-charcoal'}`}>{stall.status}</span>
              <h2 className="mt-3 font-display text-xl font-bold">{stall.name}</h2>
              <p className="text-sm text-charcoal/60">{stall.area}</p>
              <div className="mt-5 flex gap-2">
                <Link to={`/vendor/stalls/${stall._id}`} className="btn-primary flex-1 !px-4 !py-2.5">Manage</Link>
                <Link to={`/stalls/${stall._id}`} className="btn-secondary !px-4 !py-2.5">View</Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
