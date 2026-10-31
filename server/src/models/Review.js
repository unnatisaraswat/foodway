import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema({
  stall: { type: mongoose.Schema.Types.ObjectId, ref: 'Stall', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true, minlength: 10, maxlength: 1000 }
}, { timestamps: true })

reviewSchema.index({ stall: 1, user: 1 }, { unique: true })

export default mongoose.model('Review', reviewSchema)
