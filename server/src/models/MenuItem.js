import mongoose from 'mongoose'

const menuItemSchema = new mongoose.Schema({
  stall: { type: mongoose.Schema.Types.ObjectId, ref: 'Stall', required: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, default: 'General' },
  image: String,
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true })

menuItemSchema.index({ stall: 1, name: 1 })

export default mongoose.model('MenuItem', menuItemSchema)
