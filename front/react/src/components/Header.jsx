import React from 'react'





const Header = () => {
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
    return (
    <>
    
    
    {/* <!-- NAV --> */}
<nav>
  <div style={{fontFamily:"Playfair Display",seri,   fontSize:"1.7rem",color:"var(--gold)"}} className="logo">ABHSIEK PATEL</div>
  <div className="nav-links">
    <a href="#" className="active">Home</a>
    <a href="#trending">Movies</a>
    <a href="#leaderboard">Ratings</a>
  </div>
  <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
    <input className="search-bar" id="searchInput" type="text" placeholder="Search titles…"/>
    <button className="btn-login">Sign In</button>
  </div>
</nav>
    </>
  )
}

export default Header