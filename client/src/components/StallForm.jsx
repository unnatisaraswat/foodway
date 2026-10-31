import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Upload } from 'lucide-react'
import { createStall, updateStall, uploadImage } from '../services/vendorService.js'

export default function StallForm({ stall, onSaved }) {
  const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm({ defaultValues: stall ?? {} })
  const [image, setImage] = useState(stall?.image ?? '')

  async function onUpload(event) {
    const file = event.target.files?.[0]
    if (!file) return
    const formData = new FormData()
    formData.append('image', file)
    try {
      const data = await uploadImage(formData)
      setImage(data.url)
      toast.success('Image uploaded')
    } catch (error) { toast.error(error.message) }
  }

  async function onSubmit(values) {
    const payload = {
      ...values,
      image,
      location: { type: 'Point', coordinates: [Number(values.longitude), Number(values.latitude)] },
      hours: { open: values.open, close: values.close }
    }
    try {
      const data = stall ? await updateStall(stall._id, payload) : await createStall(payload)
      toast.success(stall ? 'Stall updated' : 'Stall created')
      onSaved?.(data.stall)
    } catch (error) { toast.error(error.message) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-foodway space-y-4 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="text-sm font-medium">Stall name</label><input className="input-foodway mt-2" {...register('name',{required:true})} />{errors.name && <p className="text-sm text-tomato">Name is required</p>}</div>
        <div><label className="text-sm font-medium">Category</label><input className="input-foodway mt-2" {...register('category',{required:true})} /></div>
        <div><label className="text-sm font-medium">Signature dish</label><input className="input-foodway mt-2" {...register('signatureDish',{required:true})} /></div>
        <div><label className="text-sm font-medium">Price range</label><select className="input-foodway mt-2" {...register('priceRange')}><option value="budget">Budget</option><option value="moderate">Moderate</option><option value="premium">Premium</option></select></div>
        <div><label className="text-sm font-medium">Area</label><input className="input-foodway mt-2" {...register('area',{required:true})} /></div>
        <div><label className="text-sm font-medium">Address</label><input className="input-foodway mt-2" {...register('address',{required:true})} /></div>
        <div><label className="text-sm font-medium">Longitude</label><input type="number" step="any" className="input-foodway mt-2" {...register('longitude',{required:true,valueAsNumber:true})} /></div>
        <div><label className="text-sm font-medium">Latitude</label><input type="number" step="any" className="input-foodway mt-2" {...register('latitude',{required:true,valueAsNumber:true})} /></div>
        <div><label className="text-sm font-medium">Opens</label><input type="time" className="input-foodway mt-2" {...register('open')} /></div>
        <div><label className="text-sm font-medium">Closes</label><input type="time" className="input-foodway mt-2" {...register('close')} /></div>
      </div>
      <div><label className="text-sm font-medium">Description</label><textarea rows="4" className="input-foodway mt-2" {...register('description',{required:true})} /></div>
      <label className="btn-secondary cursor-pointer"><Upload className="h-4 w-4" />Upload image<input type="file" accept="image/*" className="hidden" onChange={onUpload} /></label>
      {image && <img src={image} alt="Stall preview" className="h-40 w-40 rounded-2xl object-cover" />}
      <button className="btn-primary" disabled={isSubmitting}>{stall ? 'Save changes' : 'Create stall'}</button>
    </form>
  )
}
