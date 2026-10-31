import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Plus, Trash2 } from 'lucide-react'
import { createMenuItem, deleteMenuItem } from '../services/vendorService.js'

export default function MenuManager({ stallId, menu = [], onChanged }) {
  const { register, handleSubmit, reset, formState:{isSubmitting} } = useForm()

  async function onSubmit(values) {
    try {
      await createMenuItem(stallId, values)
      toast.success('Menu item added')
      reset()
      onChanged?.()
    } catch (error) { toast.error(error.message) }
  }

  async function remove(id) {
    try { await deleteMenuItem(id); toast.success('Item removed'); onChanged?.() }
    catch (error) { toast.error(error.message) }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="card-foodway grid gap-4 p-6 sm:grid-cols-2">
        <input className="input-foodway" placeholder="Item name" {...register('name',{required:true})} />
        <input type="number" className="input-foodway" placeholder="Price" {...register('price',{required:true,valueAsNumber:true})} />
        <input className="input-foodway sm:col-span-2" placeholder="Description" {...register('description')} />
        <button className="btn-primary sm:col-span-2" disabled={isSubmitting}><Plus className="h-4 w-4" />Add menu item</button>
      </form>

      <div className="space-y-3">
        {menu.map(item => (
          <div key={item._id} className="card-foodway flex items-center justify-between p-4">
            <div><p className="font-semibold">{item.name}</p><p className="text-sm text-charcoal/60">₹{item.price}</p></div>
            <button onClick={() => remove(item._id)} className="rounded-full bg-tomato/10 p-2 text-tomato"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  )
}
