import { useState } from 'react'
import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

export default function StallGallery({ images=[], name }) {
  const [active, setActive] = useState(null)
  const gallery = images?.length ? images : [name ? '' : ''].filter(Boolean)
  if (!gallery.length) return null
  return (
    <div>
      <div className="grid grid-cols-4 gap-3">
        {gallery.slice(0,4).map((img,i) => (
          <button key={i} onClick={() => setActive(img)} className="overflow-hidden rounded-2xl"><img src={img} alt={`${name} ${i+1}`} className="h-24 w-full object-cover" /></button>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setActive(null)} className="fixed inset-0 z-[1000] flex items-center justify-center bg-charcoal/90 p-6">
            <img src={active} alt={`${name} enlarged`} className="max-h-[85vh] max-w-full rounded-3xl object-contain" />
            <button className="absolute right-6 top-6 rounded-full bg-white p-2"><X className="h-5 w-5" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
