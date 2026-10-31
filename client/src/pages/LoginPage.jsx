import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm()

  async function onSubmit(values) {
    try { await login(values); toast.success('Welcome back!'); navigate(location.state?.from ?? '/profile') }
    catch (error) { toast.error(error.message) }
  }

  return (
    <div className="container-foodway flex justify-center py-16">
      <form onSubmit={handleSubmit(onSubmit)} className="card-foodway w-full max-w-md p-8">
        <h1 className="font-display text-3xl font-bold">Welcome back</h1>
        <label className="mt-6 block text-sm font-medium">Email</label>
        <input type="email" className="input-foodway mt-2" {...register('email',{required:'Email is required'})} />
        {errors.email && <p className="mt-1 text-sm text-tomato">{errors.email.message}</p>}
        <label className="mt-4 block text-sm font-medium">Password</label>
        <input type="password" className="input-foodway mt-2" {...register('password',{required:'Password is required'})} />
        {errors.password && <p className="mt-1 text-sm text-tomato">{errors.password.message}</p>}
        <button className="btn-primary mt-6 w-full" disabled={isSubmitting}><LogIn className="h-4 w-4" />Login</button>
        <p className="mt-6 text-center text-sm">New here? <Link to="/register" className="font-semibold text-tomato">Create account</Link></p>
      </form>
    </div>
  )
}
