
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>CineVault – Discover Movies</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet"/>
<style>
  :root {
    --gold:#e8b95a; --gold-dim:#a07c30; --bg:#0a0a0f; --bg2:#111118;
    --bg3:#1a1a26; --surface:#1e1e2e; --text:#f0ede8; --muted:#8b8a9a;
    --danger:#e05252; --success:#4cba8a;
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;overflow-x:hidden;}

  /* NAV */
  nav{position:fixed;top:0;width:100%;z-index:999;background:linear-gradient(180deg,rgba(10,10,15,.98),rgba(10,10,15,0));padding:18px 40px;display:flex;align-items:center;justify-content:space-between;backdrop-filter:blur(4px);}
  .logo{font-family:'Playfair Display',serif;font-size:1.7rem;color:var(--gold);}
  .nav-links a{color:var(--muted);text-decoration:none;margin-left:28px;font-size:.88rem;transition:color .2s;font-weight:500;}
  .nav-links a:hover,.nav-links a.active{color:var(--gold);}
  .search-bar{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:7px 16px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:.85rem;width:200px;transition:all .2s;}
  .search-bar:focus{outline:none;border-color:var(--gold-dim);width:240px;}
  .btn-login{background:transparent;border:1px solid var(--gold-dim);color:var(--gold);padding:7px 20px;border-radius:20px;font-size:.85rem;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;}
  .btn-login:hover{background:var(--gold);color:#000;}

  /* HERO */
  .hero{min-height:100vh;background:#111 center/cover no-repeat;position:relative;display:flex;align-items:flex-end;padding-bottom:80px;transition:background-image .5s;}
  .hero::before{content:'';position:absolute;inset:0;background:linear-gradient(to right,rgba(10,10,15,.95) 35%,rgba(10,10,15,.2)),linear-gradient(to top,rgba(10,10,15,1) 0%,transparent 50%);}
  .hero-content{position:relative;z-index:2;max-width:560px;padding:0 40px;}
  .hero-tag{display:inline-block;background:var(--gold);color:#000;font-size:.72rem;font-weight:700;letter-spacing:2px;padding:4px 12px;border-radius:3px;margin-bottom:16px;text-transform:uppercase;}
  .hero-title{font-family:'Playfair Display',serif;font-size:clamp(2.5rem,5vw,4rem);line-height:1.1;margin-bottom:14px;}
  .hero-meta{color:var(--muted);font-size:.85rem;margin-bottom:14px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;}
  .hero-meta .rating{color:var(--gold);font-weight:700;font-size:1rem;}
  .dot{width:4px;height:4px;background:var(--muted);border-radius:50%;display:inline-block;}
  .hero-desc{color:#b0adc0;font-size:.92rem;line-height:1.7;margin-bottom:28px;max-width:440px;}
  .hero-btns{display:flex;gap:12px;flex-wrap:wrap;}
  .btn-primary-c{background:var(--gold);color:#000;border:none;padding:12px 28px;border-radius:6px;font-weight:700;font-size:.9rem;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;}
  .btn-primary-c:hover{background:#f5cd7a;transform:translateY(-1px);}
  .btn-outline-c{background:rgba(255,255,255,.08);color:var(--text);border:1px solid rgba(255,255,255,.15);padding:12px 28px;border-radius:6px;font-size:.9rem;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;}
  .btn-outline-c:hover{background:rgba(255,255,255,.14);}

  /* GENRE PILLS */
  .genre-strip{background:var(--bg2);padding:18px 40px;display:flex;gap:10px;overflow-x:auto;border-bottom:1px solid rgba(255,255,255,.05);}
  .genre-strip::-webkit-scrollbar{display:none;}
  .genre-pill{white-space:nowrap;background:var(--surface);border:1px solid rgba(255,255,255,.08);color:var(--muted);padding:7px 18px;border-radius:20px;font-size:.82rem;cursor:pointer;transition:all .2s;font-weight:500;}
  .genre-pill:hover,.genre-pill.active{background:var(--gold);color:#000;border-color:var(--gold);font-weight:700;}

  /* SECTIONS */
  section{padding:56px 40px;}
  .section-header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:28px;}
  .section-title{font-family:'Playfair Display',serif;font-size:1.55rem;}
  .section-title span{color:var(--gold);}
  .see-all{color:var(--gold-dim);font-size:.82rem;text-decoration:none;transition:color .2s;cursor:pointer;}
  .see-all:hover{color:var(--gold);}

  /* MOVIE CARD */
  .movie-card{background:var(--surface);border-radius:10px;overflow:hidden;transition:transform .25s,box-shadow .25s;cursor:pointer;position:relative;border:1px solid rgba(255,255,255,.05);height:100%;}
  .movie-card:hover{transform:translateY(-6px);box-shadow:0 20px 50px rgba(0,0,0,.5);}
  .movie-card:hover .card-overlay{opacity:1;}
  .card-img-wrap{position:relative;aspect-ratio:2/3;overflow:hidden;}
  .card-img-wrap img{width:100%;height:100%;object-fit:cover;transition:transform .4s;}
  .movie-card:hover .card-img-wrap img{transform:scale(1.05);}
  .card-overlay{position:absolute;inset:0;background:rgba(10,10,15,.7);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s;}
  .play-btn{width:52px;height:52px;border-radius:50%;background:var(--gold);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1.2rem;}
  .badge-genre{position:absolute;top:10px;left:10px;background:rgba(10,10,15,.85);color:var(--gold);font-size:.68rem;padding:3px 9px;border-radius:4px;font-weight:700;letter-spacing:1px;text-transform:uppercase;}
  .badge-new{position:absolute;top:10px;right:10px;background:var(--danger);color:#fff;font-size:.68rem;padding:3px 9px;border-radius:4px;font-weight:700;}
  .card-body{padding:14px 14px 16px;}
  .card-title{font-family:'Playfair Display',serif;font-size:1rem;margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .card-meta{display:flex;justify-content:space-between;align-items:center;}
  .card-year{color:var(--muted);font-size:.78rem;}
  .star-rating{color:var(--gold);font-size:.82rem;font-weight:700;}
  .rating-bar-wrap{margin-top:8px;}
  .rating-bar-label{display:flex;justify-content:space-between;font-size:.72rem;color:var(--muted);margin-bottom:4px;}
  .rating-bar-track{background:rgba(255,255,255,.08);border-radius:4px;height:5px;overflow:hidden;}
  .rating-bar-fill{height:100%;background:linear-gradient(90deg,var(--gold-dim),var(--gold));border-radius:4px;transition:width .6s ease;}
  .rate-it-btn{margin-top:10px;width:100%;background:rgba(232,185,90,.1);border:1px solid rgba(232,185,90,.3);color:var(--gold);padding:7px;border-radius:6px;font-size:.8rem;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;font-weight:600;}
  .rate-it-btn:hover{background:var(--gold);color:#000;}
  .rated-badge{margin-top:8px;text-align:center;font-size:.78rem;color:var(--success);font-weight:600;}

  /* RATING MODAL */
  .modal-backdrop-r{display:none;position:fixed;inset:0;z-index:1100;background:rgba(5,5,10,.85);backdrop-filter:blur(6px);align-items:center;justify-content:center;}
  .modal-backdrop-r.open{display:flex;}
  .rating-modal{background:var(--bg3);border:1px solid rgba(232,185,90,.2);border-radius:16px;padding:36px 32px;max-width:440px;width:92%;animation:slideUp .28s ease;position:relative;}
  @keyframes slideUp{from{transform:translateY(24px);opacity:0;}to{transform:translateY(0);opacity:1;}}
  .modal-poster{width:80px;height:110px;object-fit:cover;border-radius:8px;margin-bottom:14px;}
  .modal-title{font-family:'Playfair Display',serif;font-size:1.4rem;margin-bottom:4px;}
  .modal-sub{color:var(--muted);font-size:.82rem;margin-bottom:22px;}
  .star-input{display:flex;gap:8px;margin-bottom:10px;justify-content:center;}
  .star-input .si{font-size:2.4rem;cursor:pointer;color:#3a3a50;transition:color .15s,transform .15s;line-height:1;}
  .star-input .si:hover,.star-input .si.lit{color:var(--gold);transform:scale(1.18);}
  .star-input .si.lit{transform:scale(1.1);}
  .star-lbl{text-align:center;color:var(--muted);font-size:.85rem;min-height:20px;margin-bottom:18px;}
  .btn-submit{width:100%;background:var(--gold);color:#000;border:none;padding:13px;border-radius:8px;font-weight:700;font-size:.95rem;cursor:pointer;font-family:'DM Sans',sans-serif;transition:background .2s;}
  .btn-submit:hover{background:#f5cd7a;}
  .btn-submit:disabled{background:#4a4a60;color:var(--muted);cursor:not-allowed;}
  .close-modal{position:absolute;top:14px;right:16px;background:none;border:none;color:var(--muted);font-size:1.3rem;cursor:pointer;}
  .close-modal:hover{color:var(--text);}

  /* LEADERBOARD */
  .dash-row{display:flex;align-items:center;gap:14px;margin-bottom:14px;padding:14px 18px;background:var(--surface);border-radius:10px;border:1px solid rgba(255,255,255,.05);}
  .dash-rank{font-family:'Playfair Display',serif;font-size:1.4rem;color:var(--gold-dim);min-width:36px;}
  .dash-info{flex:1;min-width:120px;}
  .dash-bar-track{flex:2;background:rgba(255,255,255,.07);border-radius:4px;height:8px;overflow:hidden;}
  .dash-bar-fill{height:100%;border-radius:4px;background:linear-gradient(90deg,var(--gold-dim),var(--gold));transition:width .8s ease;}
  .dash-pct{font-weight:700;color:var(--gold);font-size:1rem;min-width:46px;text-align:right;}
  .dash-votes{color:var(--muted);font-size:.72rem;min-width:52px;text-align:right;}

  /* NEWSLETTER */
  .newsletter{background:var(--bg3);border-radius:14px;padding:50px 40px;text-align:center;border:1px solid rgba(232,185,90,.12);}
  .newsletter h2{font-family:'Playfair Display',serif;font-size:2rem;margin-bottom:10px;}
  .newsletter p{color:var(--muted);font-size:.9rem;margin-bottom:24px;}
  .nl-form{display:flex;gap:10px;max-width:420px;margin:0 auto;}
  .nl-input{flex:1;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:var(--text);padding:11px 18px;border-radius:6px;font-family:'DM Sans',sans-serif;font-size:.88rem;}
  .nl-input:focus{outline:none;border-color:var(--gold-dim);}
  .nl-btn{background:var(--gold);color:#000;border:none;padding:11px 22px;border-radius:6px;font-weight:700;font-size:.88rem;cursor:pointer;white-space:nowrap;font-family:'DM Sans',sans-serif;transition:background .2s;}
  .nl-btn:hover{background:#f5cd7a;}

  /* FOOTER */
  footer{background:var(--bg2);border-top:1px solid rgba(255,255,255,.05);padding:40px 40px 24px;}
  .footer-logo{font-family:'Playfair Display',serif;font-size:1.4rem;color:var(--gold);margin-bottom:8px;}
  .footer-links{list-style:none;display:flex;flex-direction:column;gap:10px;}
  .footer-links a{color:#7a7990;text-decoration:none;font-size:.85rem;transition:color .2s;}
  .footer-links a:hover{color:var(--gold);}
  .footer-bottom{margin-top:36px;padding-top:20px;border-top:1px solid rgba(255,255,255,.05);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;}
  .footer-bottom p{color:var(--muted);font-size:.78rem;}

  /* LOADING */
  .skeleton{background:linear-gradient(90deg,var(--surface) 25%,var(--bg3) 50%,var(--surface) 75%);background-size:200% 100%;animation:shimmer 1.4s infinite;border-radius:8px;}
  @keyframes shimmer{0%{background-position:200% 0;}100%{background-position:-200% 0;}}
  .toast-r{position:fixed;bottom:24px;right:24px;z-index:9999;background:var(--success);color:#fff;padding:12px 22px;border-radius:10px;font-weight:600;font-size:.88rem;animation:slideUp .3s ease;display:none;}
  .toast-r.show{display:block;}

  @media(max-width:768px){
    nav{padding:14px 20px;}
    .nav-links{display:none;}
    section{padding:40px 20px;}
    .genre-strip{padding:14px 20px;}
    .hero-content{padding:0 20px;}
    .nl-form{flex-direction:column;}
    footer{padding:30px 20px 20px;}
  }
</style>
</head>
<body>

<!-- NAV -->
<nav>
  <div class="logo">Cine▸Vault</div>
  <div class="nav-links">
    <a href="#" class="active">Home</a>
    <a href="#trending">Movies</a>
    <a href="#leaderboard">Ratings</a>
  </div>
  <div style="display:flex;align-items:center;gap:14px;">
    <input class="search-bar" id="searchInput" type="text" placeholder="Search titles…"/>
    <button class="btn-login">Sign In</button>
  </div>
</nav>

<!-- HERO -->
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

<!-- GENRE PILLS -->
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
</script>
</body>
</html>
