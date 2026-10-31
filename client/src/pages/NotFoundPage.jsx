import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="container-foodway flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <Compass className="h-12 w-12 text-tomato" />
      <h1 className="mt-6 font-display text-4xl font-bold">Page not found</h1>
      <Link to="/" className="btn-primary mt-8">Back to Home</Link>
    </div>
  )
}
