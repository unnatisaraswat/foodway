import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getOverview, getAdminStalls, updateStallStatus } from '../../services/adminService.js'
import { toast } from 'sonner'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null)
  const [stalls, setStalls] = useState([])
  const [loading, setLoading] = useState(true)

  async function load() {
    const [overview, stallData] = await Promise.all([getOverview(), getAdminStalls()])
    setStats(overview.stats)
    setStalls(stallData.stalls)
    setLoading(false)
  }

  useEffect(() => { load().catch(() => setLoading(false)) }, [])

  async function setStatus(id, status) {
    try { await updateStallStatus(id, status); toast.success(`Stall ${status}`); load() }
    catch (error) { toast.error(error.message) }
  }

  return (
    <div className="container-foodway py-12">
      <h1 className="section-title">Admin Dashboard</h1>
      {loading ? <div className="mt-10 skeleton h-64 w-full" /> : (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-4">
            {[['Users',stats.users],['Stalls',stats.stalls],['Pending',stats.pendingStalls],['Reviews',stats.reviews]].map(([label,value]) => (
              <div key={label} className="card-foodway p-6"><p className="text-3xl font-bold">{value}</p><p className="text-sm text-charcoal/60">{label}</p></div>
            ))}
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold">Stall moderation</h2>
          <div className="mt-6 space-y-4">
            {stalls.map(stall => (
              <div key={stall._id} className="card-foodway flex flex-wrap items-center justify-between gap-4 p-5">
                <div><p className="font-semibold">{stall.name}</p><p className="text-sm text-charcoal/60">{stall.area} · {stall.status}</p></div>
                <div className="flex gap-2">
                  <button onClick={() => setStatus(stall._id,'approved')} className="btn-primary !px-4 !py-2">Approve</button>
                  <button onClick={() => setStatus(stall._id,'rejected')} className="btn-secondary !px-4 !py-2">Reject</button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10"><Link to="/admin/reviews" className="btn-secondary">Moderate reviews</Link></div>
        </>
      )}
    </div>
  )
}
