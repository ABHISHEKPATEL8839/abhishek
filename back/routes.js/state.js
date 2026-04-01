const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const Rating = require('../models/Rating');

// ─── DASHBOARD STATS ──────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const totalMovies = await Movie.countDocuments();
    const totalRatings = await Rating.countDocuments();
    const featuredMovies = await Movie.countDocuments({ isFeatured: true });
    const trendingMovies = await Movie.countDocuments({ isTrending: true });

    // Top rated movies
    const topRated = await Movie.find({ ratingCount: { $gt: 0 } })
      .sort({ totalStars: -1 })
      .limit(5)
      .select('title ratingCount totalStars year genre');

    // Genre breakdown
    const genreBreakdown = await Movie.aggregate([
      { $group: { _id: '$genre', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Recent ratings
    const recentRatings = await Rating.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('movieId', 'title');

    res.json({
      success: true,
      data: {
        totalMovies,
        totalRatings,
        featuredMovies,
        trendingMovies,
        topRated,
        genreBreakdown,
        recentRatings
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
