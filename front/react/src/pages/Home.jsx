import React from 'react'

const Home = () => {
  return (
   <>
   
   
   
   
   






{/* <!-- HERO --> */}
<div class="hero" id="hero" style="background-image:url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1800')">
  <div class="hero-content">
    <span class="hero-tag" id="heroTag">⭐ Editor's Pick</span>
    <h1 class="hero-title" id="heroTitle">Loading…</h1>
    <div class="hero-meta" id="heroMeta"></div>
    <p class="hero-desc" id="heroDesc"></p>
    <div class="hero-btns">
      <button class="btn-primary-c" id="heroRateBtn">★ Rate This</button>
      <button class="btn-outline-c">+ Watchlist</button>
    </div>
  </div>
</div>

{/* <!-- GENRE PILLS --> */}
<div class="genre-strip" id="genreStrip">
  <div class="genre-pill active" data-genre="All">All</div>
</div>

<!-- TRENDING -->
<section style="background:var(--bg2);" id="trending">
  <div class="section-header">
    <h2 class="section-title">Trending <span>Now</span></h2>
    <span class="see-all" onclick="filterGenre('All')">See all →</span>
  </div>
  <div class="row g-3" id="trendingGrid">
    <!-- dynamic -->
  </div>
</section>

<!-- ALL MOVIES -->
<section id="allMovies">
  <div class="section-header">
    <h2 class="section-title">All <span>Movies</span></h2>
    <span class="see-all" id="movieCount"></span>
  </div>
  <div class="row g-3" id="moviesGrid"></div>
</section>

<!-- LEADERBOARD -->
<section style="background:var(--bg2);" id="leaderboard">
  <div class="section-header">
    <h2 class="section-title">Community <span>Ratings</span></h2>
    <span style="color:var(--muted);font-size:.8rem;" id="totalVotesLbl">0 ratings</span>
  </div>
  <div id="leaderboardRows">
    <p style="color:var(--muted);font-size:.88rem;text-align:center;padding:30px 0;" id="lbEmpty">No ratings yet — be the first to rate!</p>
  </div>
</section>

<!-- NEWSLETTER -->
<section>
  <div class="newsletter">
    <h2>Never Miss a <span style="color:var(--gold)">Premiere</span></h2>
    <p>Weekly curated picks, new releases, and exclusive trailers.</p>
    <div class="nl-form">
      <input class="nl-input" type="email" placeholder="your@email.com"/>
      <button class="nl-btn" id="nlBtn">Subscribe</button>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="row g-4 mb-2">
    <div class="col-12 col-md-4">
      <div class="footer-logo">CineVault</div>
      <p style="color:var(--muted);font-size:.82rem;max-width:280px;line-height:1.6;">Your premium destination for movies, series, and cinematic stories from around the world.</p>
    </div>
    <div class="col-6 col-md-2"><p style="color:var(--muted);font-size:.78rem;text-transform:uppercase;letter-spacing:1.5px;font-weight:700;margin-bottom:14px;">Explore</p>
      <ul class="footer-links"><li><a href="#">Home</a></li><li><a href="#">Movies</a></li><li><a href="#">Top Rated</a></li></ul></div>
    <div class="col-6 col-md-2"><p style="color:var(--muted);font-size:.78rem;text-transform:uppercase;letter-spacing:1.5px;font-weight:700;margin-bottom:14px;">Company</p>
      <ul class="footer-links"><li><a href="#">About</a></li><li><a href="#">Contact</a></li><li><a href="#">Privacy</a></li></ul></div>
  </div>
  <div class="footer-bottom"><p>© 2026 CineVault. All rights reserved.</p></div>
</footer>

<!-- RATING MODAL -->
<div class="modal-backdrop-r" id="ratingModal">
  <div class="rating-modal">
    <button class="close-modal" id="closeModal">✕</button>
    <div style="text-align:center;">
      <img id="modalPoster" class="modal-poster" src="" alt="" onerror="this.style.display='none'"/>
    </div>
    <div class="modal-title" id="modalTitle"></div>
    <div class="modal-sub" id="modalSub"></div>
    <div class="star-input" id="starInput">
      <span class="si" data-val="1">★</span>
      <span class="si" data-val="2">★</span>
      <span class="si" data-val="3">★</span>
      <span class="si" data-val="4">★</span>
      <span class="si" data-val="5">★</span>
    </div>
    <div class="star-lbl" id="starLbl">Tap a star to rate</div>
    <button class="btn-submit" id="submitBtn" disabled>Submit Rating</button>
  </div>
</div>

<!-- TOAST -->
<div class="toast-r" id="toastEl"></div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script>
const API = 'http://localhost:5000/api';
const USER_ID = 'user_' + (localStorage.getItem('cv_uid') || (() => { const id = Math.random().toString(36).slice(2); localStorage.setItem('cv_uid', id); return id; })());

let allMovies = [], currentMovieId = null, selectedStar = 0;
const starLabels = ['','Poor','Fair','Good','Great','Outstanding!'];

// ── TOAST ─────────────────────────────────────────────────────────────────────
function showToast(msg, isError = false) {
  const t = document.getElementById('toastEl');
  t.textContent = msg;
  t.style.background = isError ? 'var(--danger)' : 'var(--success)';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ── FETCH ALL MOVIES ──────────────────────────────────────────────────────────
async function fetchMovies(params = {}) {
  try {
    const q = new URLSearchParams(params).toString();
    const r = await fetch(`${API}/movies?${q}`);
    const data = await r.json();
    return data.success ? data.data : [];
  } catch(e) {
    console.error('Backend not reachable:', e);
    showToast('⚠️ Cannot connect to backend. Is server running on port 5000?', true);
    return [];
  }
}

// ── RENDER MOVIE CARD ─────────────────────────────────────────────────────────
function movieCard(m, size='col-6 col-sm-4 col-lg-3') {
  const avg = m.avgRating || 0;
  const pct = m.ratingPercent || 0;
  return `
  <div class="${size}">
    <div class="movie-card" data-id="${m._id}">
      <div class="card-img-wrap">
        <img src="${m.posterUrl || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400'}" alt="${m.title}" loading="lazy"/>
        <div class="badge-genre">${m.genre}</div>
        ${m.isNew ? '<div class="badge-new">NEW</div>' : ''}
        <div class="card-overlay"><button class="play-btn" onclick="openModal('${m._id}')">▶</button></div>
      </div>
      <div class="card-body">
        <div class="card-title">${m.title}</div>
        <div class="card-meta">
          <span class="card-year">${m.year}</span>
          <span class="star-rating">★ ${m.imdbRating || '–'}</span>
        </div>
        <div class="rating-bar-wrap" id="bar_${m._id}">
          <div class="rating-bar-label">
            <span>User Score</span>
            <span id="pct_${m._id}">${pct > 0 ? pct+'%' : '–'}</span>
          </div>
          <div class="rating-bar-track"><div class="rating-bar-fill" id="fill_${m._id}" style="width:${pct}%"></div></div>
          <div id="votes_${m._id}" style="font-size:.7rem;color:var(--muted);margin-top:3px;">${m.ratingCount > 0 ? `${m.ratingCount} vote${m.ratingCount!==1?'s':''} · avg ${avg}/5` : '0 votes'}</div>
        </div>
        <button class="rate-it-btn" id="rateBtn_${m._id}" onclick="openModal('${m._id}')">☆ Rate This Movie</button>
        <div class="rated-badge" id="rated_${m._id}" style="display:none;">✓ You rated this!</div>
      </div>
    </div>
  </div>`;
}

// ── RENDER HERO ───────────────────────────────────────────────────────────────
function renderHero(m) {
  if (!m) return;
  const hero = document.getElementById('hero');
  if (m.posterUrl) hero.style.backgroundImage = `url('${m.posterUrl}')`;
  document.getElementById('heroTitle').textContent = m.title;
  document.getElementById('heroTag').textContent = m.isTrending ? '🔥 Trending' : '⭐ Editor\'s Pick';
  const avg = m.avgRating || 0;
  const pct = m.ratingPercent || 0;
  document.getElementById('heroMeta').innerHTML = `
    <span class="rating">★ ${m.imdbRating || '–'}</span>
    <span class="dot"></span><span>${m.year}</span>
    <span class="dot"></span><span>${m.duration || ''}</span>
    <span class="dot"></span><span>${m.genre}</span>
    ${pct > 0 ? `<span class="dot"></span><span style="color:var(--gold)">👥 ${pct}% user score</span>` : ''}
  `;
  document.getElementById('heroDesc').textContent = m.description || '';
  document.getElementById('heroRateBtn').onclick = () => openModal(m._id);
}

// ── RENDER GENRES ─────────────────────────────────────────────────────────────
function renderGenres(movies) {
  const genres = ['All', ...new Set(movies.map(m => m.genre))];
  const strip = document.getElementById('genreStrip');
  strip.innerHTML = genres.map(g => `<div class="genre-pill${g==='All'?' active':''}" data-genre="${g}" onclick="filterGenre('${g}')">${g}</div>`).join('');
}

// ── FILTER BY GENRE ───────────────────────────────────────────────────────────
function filterGenre(genre) {
  document.querySelectorAll('.genre-pill').forEach(p => p.classList.toggle('active', p.dataset.genre === genre));
  const filtered = genre === 'All' ? allMovies : allMovies.filter(m => m.genre === genre);
  document.getElementById('moviesGrid').innerHTML = filtered.map(m => movieCard(m)).join('');
  document.getElementById('movieCount').textContent = `${filtered.length} movies`;
  restoreUserRatings();
}

// ── RESTORE USER RATINGS FROM LOCALSTORAGE ────────────────────────────────────
function restoreUserRatings() {
  try {
    const saved = JSON.parse(localStorage.getItem('cv_ratings') || '{}');
    Object.entries(saved).forEach(([id, stars]) => {
      const btn = document.getElementById(`rateBtn_${id}`);
      const badge = document.getElementById(`rated_${id}`);
      if (btn) btn.textContent = `★ ${stars}/5 – Update Rating`;
      if (badge) badge.style.display = 'block';
    });
  } catch(e) {}
}

// ── RENDER LEADERBOARD ────────────────────────────────────────────────────────
function renderLeaderboard(movies) {
  const rated = movies.filter(m => m.ratingCount > 0).sort((a,b) => (b.ratingPercent||0)-(a.ratingPercent||0));
  const totalVotes = rated.reduce((s,m) => s + (m.ratingCount||0), 0);
  document.getElementById('totalVotesLbl').textContent = `${totalVotes} rating${totalVotes!==1?'s':''} submitted`;
  const empty = document.getElementById('lbEmpty');
  const rows = document.getElementById('leaderboardRows');
  if (rated.length === 0) { empty.style.display='block'; return; }
  empty.style.display = 'none';
  rows.innerHTML = rated.map((m, i) => {
    const avg = m.avgRating || 0;
    const pct = m.ratingPercent || 0;
    const stars = '★'.repeat(Math.round(avg)) + '☆'.repeat(5 - Math.round(avg));
    return `
    <div class="dash-row">
      <span class="dash-rank">#${i+1}</span>
      ${m.posterUrl ? `<img src="${m.posterUrl}" style="width:38px;height:54px;object-fit:cover;border-radius:6px;flex-shrink:0;" alt=""/>` : ''}
      <div class="dash-info">
        <div style="font-weight:600;font-size:.9rem;">${m.title}</div>
        <div style="color:var(--muted);font-size:.75rem;">${m.year} · ${m.genre}</div>
        <div style="color:var(--gold);font-size:.82rem;margin-top:2px;">${stars}</div>
      </div>
      <div class="dash-bar-track"><div class="dash-bar-fill" style="width:${pct}%"></div></div>
      <span class="dash-pct">${pct}%</span>
      <span class="dash-votes">${m.ratingCount}v</span>
    </div>`;
  }).join('');
}

// ── INIT ──────────────────────────────────────────────────────────────────────
async function init() {
  allMovies = await fetchMovies();
  if (allMovies.length === 0) return;

  const featured = allMovies.find(m => m.isFeatured) || allMovies[0];
  renderHero(featured);
  renderGenres(allMovies);

  // Trending section
  const trending = allMovies.filter(m => m.isTrending).slice(0, 6);
  document.getElementById('trendingGrid').innerHTML = trending.map(m => movieCard(m, 'col-6 col-sm-4 col-xl-2')).join('');

  // All movies
  document.getElementById('moviesGrid').innerHTML = allMovies.map(m => movieCard(m)).join('');
  document.getElementById('movieCount').textContent = `${allMovies.length} movies`;

  renderLeaderboard(allMovies);
  restoreUserRatings();
}

// ── MODAL ─────────────────────────────────────────────────────────────────────
function openModal(id) {
  currentMovieId = id;
  selectedStar = 0;
  const m = allMovies.find(x => x._id === id);
  if (!m) return;

  document.getElementById('modalPoster').src = m.posterUrl || '';
  document.getElementById('modalTitle').textContent = m.title;
  document.getElementById('modalSub').textContent = `${m.year} · ${m.genre}${m.director ? ' · ' + m.director : ''}`;

  const saved = JSON.parse(localStorage.getItem('cv_ratings') || '{}');
  const prevStars = saved[id] || 0;
  selectedStar = prevStars;
  highlightStars(prevStars);
  document.getElementById('starLbl').textContent = prevStars ? `Your current rating: ${prevStars}★` : 'Tap a star to rate';
  document.getElementById('submitBtn').disabled = !prevStars;

  document.getElementById('ratingModal').classList.add('open');
}

function highlightStars(val) {
  document.querySelectorAll('#starInput .si').forEach(s => s.classList.toggle('lit', parseInt(s.dataset.val) <= val));
}

document.querySelectorAll('#starInput .si').forEach(s => {
  s.addEventListener('mouseenter', () => highlightStars(parseInt(s.dataset.val)));
  s.addEventListener('mouseleave', () => highlightStars(selectedStar));
  s.addEventListener('click', () => {
    selectedStar = parseInt(s.dataset.val);
    highlightStars(selectedStar);
    document.getElementById('starLbl').textContent = starLabels[selectedStar];
    document.getElementById('submitBtn').disabled = false;
  });
});

document.getElementById('closeModal').onclick = () => document.getElementById('ratingModal').classList.remove('open');
document.getElementById('ratingModal').addEventListener('click', e => { if (e.target.id === 'ratingModal') e.target.classList.remove('open'); });

// ── SUBMIT RATING → BACKEND ───────────────────────────────────────────────────
document.getElementById('submitBtn').addEventListener('click', async () => {
  if (!selectedStar || !currentMovieId) return;
  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.textContent = 'Saving…';

  try {
    const r = await fetch(`${API}/movies/${currentMovieId}/rate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stars: selectedStar, userId: USER_ID })
    });
    const data = await r.json();

    if (data.success) {
      // Save to localStorage for UI persistence
      const saved = JSON.parse(localStorage.getItem('cv_ratings') || '{}');
      saved[currentMovieId] = selectedStar;
      localStorage.setItem('cv_ratings', JSON.stringify(saved));

      // Update card UI
      const d = data.data;
      const pct = d.ratingPercent;
      const avg = d.avgRating;
      const count = d.ratingCount;
      ['fill_', 'pct_', 'votes_', 'rateBtn_', 'rated_'].forEach(prefix => {
        const el = document.getElementById(prefix + currentMovieId);
        if (!el) return;
        if (prefix === 'fill_') el.style.width = pct + '%';
        if (prefix === 'pct_') el.textContent = pct + '%';
        if (prefix === 'votes_') el.textContent = `${count} vote${count!==1?'s':''} · avg ${avg}/5`;
        if (prefix === 'rateBtn_') el.textContent = `★ ${selectedStar}/5 – Update Rating`;
        if (prefix === 'rated_') el.style.display = 'block';
      });

      // Refresh leaderboard
      allMovies = await fetchMovies();
      renderLeaderboard(allMovies);

      showToast(`✓ ${selectedStar}★ rating saved for "${allMovies.find(m=>m._id===currentMovieId)?.title}"!`);
      document.getElementById('ratingModal').classList.remove('open');
    } else {
      showToast(data.message || 'Error saving rating', true);
    }
  } catch(e) {
    showToast('❌ Backend unreachable. Start server with: npm run dev', true);
  }

  btn.disabled = false;
  btn.textContent = 'Submit Rating';
});

// ── SEARCH ────────────────────────────────────────────────────────────────────
let searchTimer;
document.getElementById('searchInput').addEventListener('input', e => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(async () => {
    const q = e.target.value.trim();
    const movies = q ? await fetchMovies({ search: q }) : allMovies;
    document.getElementById('moviesGrid').innerHTML = movies.map(m => movieCard(m)).join('');
    document.getElementById('movieCount').textContent = `${movies.length} movies`;
    restoreUserRatings();
  }, 400);
});

// ── NEWSLETTER ────────────────────────────────────────────────────────────────
document.getElementById('nlBtn').addEventListener('click', () => {
  const inp = document.querySelector('.nl-input');
  const btn = document.getElementById('nlBtn');
  if (inp.value.includes('@')) {
    btn.textContent = '✓ Subscribed!'; btn.style.background = 'var(--success)'; inp.value='';
    setTimeout(() => { btn.textContent='Subscribe'; btn.style.background=''; }, 2500);
  } else {
    inp.style.borderColor='var(--danger)'; setTimeout(()=>inp.style.borderColor='',1500);
  }
});

// ── START ─────────────────────────────────────────────────────────────────────
init();


   </>
  )
}

export default Home