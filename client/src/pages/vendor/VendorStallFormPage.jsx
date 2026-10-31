import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import StallForm from '../../components/StallForm.jsx'
import MenuManager from '../../components/MenuManager.jsx'
import { getMyStalls } from '../../services/vendorService.js'
import apiClient from '../../services/apiClient.js'

export default function VendorStallFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [stall, setStall] = useState(null)
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(Boolean(id))

  async function load() {
    if (!id) return
    const [stallData, menuData] = await Promise.all([
      apiClient.get(`/stalls/${id}`).then(r => r.data),
      apiClient.get(`/stalls/${id}/menu`).then(r => r.data)
    ])
    setStall(stallData.stall)
    setMenu(menuData.menu)
    setLoading(false)
  }

  useEffect(() => { load().catch(() => setLoading(false)) }, [id])

  if (loading) return <div className="container-foodway py-20"><div className="skeleton h-96 w-full" /></div>

  return (
    <div className="container-foodway py-12">
      <h1 className="section-title">{id ? 'Manage stall' : 'Create stall'}</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <StallForm stall={stall} onSaved={data => navigate(`/vendor/stalls/${data._id}`)} />
        {id && (
          <div>
            <h2 className="font-display text-2xl font-bold">Menu</h2>
            <div className="mt-5"><MenuManager stallId={id} menu={menu} onChanged={load} /></div>
          </div>
        )}
      </div>
    </div>
  )
}
