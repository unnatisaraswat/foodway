import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function RegisterPage() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm()

  async function onSubmit(values) {
    try { await registerUser(values); toast.success('Account created'); navigate('/profile') }
    catch (error) { toast.error(error.message) }
  }

  return (
    <div className="container-foodway flex justify-center py-16">
      <form onSubmit={handleSubmit(onSubmit)} className="card-foodway w-full max-w-md p-8">
        <h1 className="font-display text-3xl font-bold">Create account</h1>
        <label className="mt-6 block text-sm font-medium">Full name</label>
        <input className="input-foodway mt-2" {...register('name',{required:'Name is required'})} />
        <label className="mt-4 block text-sm font-medium">Email</label>
        <input type="email" className="input-foodway mt-2" {...register('email',{required:'Email is required'})} />
        <label className="mt-4 block text-sm font-medium">Password</label>
        <input type="password" className="input-foodway mt-2" {...register('password',{required:'Password is required',minLength:{value:8,message:'Use at least 8 characters'}})} />
        {errors.password && <p className="mt-1 text-sm text-tomato">{errors.password.message}</p>}
        <button className="btn-primary mt-6 w-full" disabled={isSubmitting}><UserPlus className="h-4 w-4" />Create account</button>
        <p className="mt-6 text-center text-sm">Already registered? <Link to="/login" className="font-semibold text-tomato">Login</Link></p>
      </form>
    </div>
  )
}
