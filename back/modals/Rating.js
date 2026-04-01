const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  userId: { type: String, required: true }, // IP or session-based user ID
  stars: { type: Number, required: true, min: 1, max: 5 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// One rating per user per movie
ratingSchema.index({ movieId: 1, userId: 1 }, { unique: true });

module.exports = mongoose.model('Rating', ratingSchema);
