import mongoose from 'mongoose'

const operatingHoursSchema = new mongoose.Schema({
  open: { type: String, required: true },
  close: { type: String, required: true }
}, { _id: false })

const stallSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, maxlength: 1200 },
  category: { type: String, required: true },
  signatureDish: { type: String, required: true },
  address: { type: String, required: true },
  area: { type: String, required: true },
  priceRange: { type: String, enum: ['budget', 'moderate', 'premium'], default: 'budget' },
  image: { type: String, default: '' },
  gallery: [{ type: String }],
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true }
  },
  hours: operatingHoursSchema,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 }
}, { timestamps: true })

stallSchema.index({ location: '2dsphere' })
stallSchema.index({ name: 'text', signatureDish: 'text', area: 'text', category: 'text' })
stallSchema.index({ category: 1, status: 1 })
stallSchema.index({ owner: 1 })

export default mongoose.model('Stall', stallSchema)
