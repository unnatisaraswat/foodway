import { useEffect, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { getAdminReviews, deleteReview } from '../../services/adminService.js'

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  async function load() {
    const data = await getAdminReviews()
    setReviews(data.reviews)
    setLoading(false)
  }

  useEffect(() => { load().catch(() => setLoading(false)) }, [])

  async function remove(id) {
    try { await deleteReview(id); toast.success('Review removed'); load() }
    catch (error) { toast.error(error.message) }
  }

  return (
    <div className="container-foodway py-12">
      <h1 className="section-title">Review Moderation</h1>
      {loading ? <div className="mt-10 skeleton h-40 w-full" /> : (
        <div className="mt-8 space-y-4">
          {reviews.map(review => (
            <div key={review._id} className="card-foodway flex items-start justify-between gap-4 p-5">
              <div><p className="font-semibold">{review.user?.name ?? 'User'}</p><p className="text-sm text-charcoal/60">{review.comment}</p></div>
              <button onClick={() => remove(review._id)} className="rounded-full bg-tomato/10 p-2 text-tomato"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
