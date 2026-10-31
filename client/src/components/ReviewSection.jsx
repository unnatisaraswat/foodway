import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { useAuth } from '../context/AuthContext.jsx'
import { getReviews, createReview } from '../services/stallService.js'

export default function ReviewSection({ stallId }) {
  const { isAuthenticated } = useAuth()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const { register, handleSubmit, reset, formState:{errors,isSubmitting} } = useForm()

  useEffect(() => {
    getReviews(stallId).then(data => setReviews(data.reviews)).catch(() => {}).finally(() => setLoading(false))
  }, [stallId])

  async function onSubmit(values) {
    try {
      const data = await createReview(stallId, values)
      setReviews(cur => [data.review, ...cur])
      reset()
      toast.success('Review submitted')
    } catch (error) { toast.error(error.message) }
  }

  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-bold">Reviews</h2>
      {isAuthenticated ? (
        <form onSubmit={handleSubmit(onSubmit)} className="card-foodway mt-5 space-y-4 p-6">
          <select className="input-foodway" {...register('rating',{required:true})}>{[5,4,3,2,1].map(n => <option key={n} value={n}>{n} stars</option>)}</select>
          <textarea rows="4" className="input-foodway" placeholder="Share your experience" {...register('comment',{required:'Review is required',minLength:{value:10,message:'Use at least 10 characters'}})} />
          {errors.comment && <p className="text-sm text-tomato">{errors.comment.message}</p>}
          <button className="btn-primary" disabled={isSubmitting}>Submit review</button>
        </form>
      ) : <p className="mt-3 text-sm text-charcoal/60">Login to submit a review.</p>}
      <div className="mt-6 space-y-4">
        {loading && <div className="skeleton h-24 w-full" />}
        {!loading && !reviews.length && <p className="text-sm text-charcoal/60">No reviews yet.</p>}
        {reviews.map(r => (
          <article key={r._id} className="card-foodway p-5">
            <div className="flex justify-between"><p className="font-semibold">{r.user?.name ?? 'User'}</p><span className="flex items-center gap-1 text-sm font-semibold"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{r.rating}</span></div>
            <p className="mt-2 text-sm text-charcoal/70">{r.comment}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
