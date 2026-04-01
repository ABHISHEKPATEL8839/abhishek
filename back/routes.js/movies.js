const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const Rating = require('../models/Rating');

// ─── GET ALL MOVIES ───────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { genre, trending, featured, search, sort } = req.query;
    const filter = {};

    if (genre && genre !== 'All') filter.genre = genre;
    if (trending === 'true') filter.isTrending = true;
    if (featured === 'true') filter.isFeatured = true;
    if (search) filter.title = { $regex: search, $options: 'i' };

    let sortObj = { createdAt: -1 };
    if (sort === 'rating') sortObj = { totalStars: -1 };
    if (sort === 'year') sortObj = { year: -1 };
    if (sort === 'title') sortObj = { title: 1 };

    const movies = await Movie.find(filter).sort(sortObj);
    res.json({ success: true, count: movies.length, data: movies });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── GET SINGLE MOVIE ─────────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    res.json({ success: true, data: movie });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── CREATE MOVIE (Admin) ─────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).json({ success: true, data: movie, message: 'Movie added successfully' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ─── UPDATE MOVIE (Admin) ─────────────────────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    res.json({ success: true, data: movie, message: 'Movie updated successfully' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ─── DELETE MOVIE (Admin) ─────────────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    // Also delete all ratings for this movie
    await Rating.deleteMany({ movieId: req.params.id });
    res.json({ success: true, message: 'Movie deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── SUBMIT / UPDATE RATING ───────────────────────────────────────────────────
router.post('/:id/rate', async (req, res) => {
  try {
    const { stars, userId } = req.body;
    const movieId = req.params.id;

    if (!stars || stars < 1 || stars > 5)
      return res.status(400).json({ success: false, message: 'Stars must be 1–5' });
    if (!userId)
      return res.status(400).json({ success: false, message: 'userId is required' });

    const movie = await Movie.findById(movieId);
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });

    // Check existing rating
    const existing = await Rating.findOne({ movieId, userId });

    if (existing) {
      // Update: adjust movie totals
      movie.totalStars = movie.totalStars - existing.stars + Number(stars);
      existing.stars = stars;
      existing.updatedAt = new Date();
      await existing.save();
    } else {
      // New rating
      await Rating.create({ movieId, userId, stars });
      movie.totalStars += Number(stars);
      movie.ratingCount += 1;
    }

    await movie.save();

    res.json({
      success: true,
      message: existing ? 'Rating updated' : 'Rating submitted',
      data: {
        avgRating: movie.avgRating,
        ratingPercent: movie.ratingPercent,
        ratingCount: movie.ratingCount,
        userStars: Number(stars)
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── GET USER'S RATING FOR A MOVIE ───────────────────────────────────────────
router.get('/:id/my-rating', async (req, res) => {
  try {
    const { userId } = req.query;
    const rating = await Rating.findOne({ movieId: req.params.id, userId });
    res.json({ success: true, data: rating ? { stars: rating.stars } : null });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── GET ALL RATINGS FOR LEADERBOARD ─────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find({ ratingCount: { $gt: 0 } })
      .sort({ totalStars: -1 })
      .select('title ratingCount totalStars year genre');
    res.json({ success: true, data: movies });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
