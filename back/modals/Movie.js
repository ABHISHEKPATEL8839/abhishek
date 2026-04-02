import mongoose from "../conn/db.js";

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  year: { type: Number, required: true },
  genre: { type: String, required: true },
  description: { type: String, default: '' },
  posterUrl: { type: String, default: '' },
  director: { type: String, default: '' },
  duration: { type: String, default: '' },
  isNew: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  isTrending: { type: Boolean, default: false },
  imdbRating: { type: Number, default: 0, min: 0, max: 10 },

  // Rating system
  totalStars: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },

  createdAt: { type: Date, default: Date.now }
});

// Virtual: average rating (out of 5)
movieSchema.virtual('avgRating').get(function () {
  if (this.ratingCount === 0) return 0;
  return parseFloat((this.totalStars / this.ratingCount).toFixed(2));
});

// Virtual: percentage score (out of 100)
movieSchema.virtual('ratingPercent').get(function () {
  if (this.ratingCount === 0) return 0;
  return Math.round((this.totalStars / this.ratingCount / 5) * 100);
});

movieSchema.set('toJSON', { virtuals: true });
movieSchema.set('toObject', { virtuals: true });

let moviemodel=mongoose.model('Movie', movieSchema);
export default moviemodel
