import express from 'express'
import dotenv from 'dotenv';
import mongoose from 'mongoose'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import { PORT } from './conn/conn.js';
import moviesRoute from './routes/movies.js'
import statsRoute from './routes/state.js'
import { MONGODB_URI } from './conn/conn.js';
import Movie from './modals/Movie.js';
dotenv.config();
const app = express();
// let PORT = process.env.PORT || 5000;

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:5500'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ now this will work
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// ─── MONGODB CONNECTION ───────────────────────────────────────────────────────
mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('✅ MongoDB Connected:', mongoose.connection.host);
    await seedDefaultMovies(); // Seed sample data on first run
  })
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err.message);
    process.exit(1);
  });

// ─── ROUTES ───────────────────────────────────────────────────────────────────


app.use('/api/movies', moviesRoute)
app.use('/api/stats', statsRoute)

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '🎬 CineVault API is running',
    timestamp: new Date().toISOString(),
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ─── SEED MOVIES ──────────────────────────────────────────────────────────────
async function seedDefaultMovies() {
  const count = await Movie.countDocuments();
  if (count > 0) return; // Already seeded

  console.log('🌱 Seeding default movies...');
  const defaultMovies = [
    { title: 'Oppenheimer', year: 2023, genre: 'Biography', description: 'The story of J. Robert Oppenheimer and his role in the Manhattan Project.', posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400', director: 'Christopher Nolan', duration: '3h 0m', isFeatured: true, isTrending: true, imdbRating: 8.9 },
    { title: 'Dune: Part Two', year: 2024, genre: 'Sci-Fi', description: 'Paul Atreides unites with Chani and the Fremen to seek revenge against those who destroyed his family.', posterUrl: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400', director: 'Denis Villeneuve', duration: '2h 47m', isTrending: true, isNew: true, imdbRating: 8.6 },
    { title: 'Poor Things', year: 2023, genre: 'Drama', description: 'The incredible tale about the fantastical evolution of Bella Baxter.', posterUrl: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400', director: 'Yorgos Lanthimos', duration: '2h 21m', isTrending: true, imdbRating: 8.0 },
    { title: 'Killers of the Flower Moon', year: 2023, genre: 'Crime', description: 'Members of the Osage Nation are murdered under mysterious circumstances in 1920s Oklahoma.', posterUrl: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400', director: 'Martin Scorsese', duration: '3h 26m', isTrending: true, imdbRating: 7.7 },
    { title: 'Wonka', year: 2023, genre: 'Fantasy', description: 'The story of Willy Wonka and how he became the world\'s greatest inventor.', posterUrl: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400', director: 'Paul King', duration: '1h 56m', isTrending: true, isNew: true, imdbRating: 7.1 },
    { title: 'Spider-Man: ATSV', year: 2023, genre: 'Action', description: 'Miles Morales catapults across the Multiverse, meeting a team of Spider-People.', posterUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400', director: 'Joaquim Dos Santos', duration: '2h 20m', isTrending: true, imdbRating: 8.6 },
    { title: 'Parasite', year: 2019, genre: 'Thriller', description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family.', posterUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400', director: 'Bong Joon-ho', duration: '2h 12m', isFeatured: true, imdbRating: 8.5 },
    { title: 'Interstellar', year: 2014, genre: 'Sci-Fi', description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', posterUrl: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400', director: 'Christopher Nolan', duration: '2h 49m', isFeatured: true, imdbRating: 8.7 },
    { title: 'Inception', year: 2010, genre: 'Thriller', description: 'A thief who steals corporate secrets through the use of dream-sharing technology.', posterUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400', director: 'Christopher Nolan', duration: '2h 28m', isFeatured: true, imdbRating: 8.8 },
    { title: 'La La Land', year: 2016, genre: 'Romance', description: 'While navigating their careers in Los Angeles, a jazz musician and an aspiring actress fall in love.', posterUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400', director: 'Damien Chazelle', duration: '2h 8m', imdbRating: 8.0 },
  ];

  await Movie.insertMany(defaultMovies);
  console.log(`✅ Seeded ${defaultMovies.length} movies`);
}

// ─── START SERVER ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log ("server running to port ----------", PORT)
  console.log(`\n🎬 CineVault Backend running on http://localhost:${PORT}`);
  console.log(`📡 API Base: http://localhost:${PORT}/api`);
  console.log(`💾 MongoDB URI: ${MONGODB_URI}\n`);
});
convext 