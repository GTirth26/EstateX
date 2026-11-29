import mongoose from 'mongoose';

const ReviewSchema = new mongoose.Schema({
  property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
  author: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  text: { type: String, required: true },
  date: { type: String, required: true }
}, { timestamps: true });

const Review = mongoose.models.Review || mongoose.model('Review', ReviewSchema);
export default Review;
