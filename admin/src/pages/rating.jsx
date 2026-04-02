import { useState, useEffect } from 'react'
import api from '../../ApI'

// ── STYLES ──────────────────────────────────────────────────────────────────
const S = {
  gold: '#e8b95a', goldDim: '#a07c30', bg: '#0a0a0f', bg2: '#111118',
  bg3: '#1a1a26', surface: '#1e1e2e', text: '#f0ede8', muted: '#8b8a9a',
  danger: '#e05252', success: '#4cba8a', border: 'rgba(255,255,255,0.08)'
}

const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${S.bg}; color: ${S.text}; font-family: 'DM Sans', sans-serif; }
  ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: ${S.bg2}; }
  ::-webkit-scrollbar-thumb { background: ${S.goldDim}; border-radius: 3px; }
  input, select, textarea {
    background: rgba(255,255,255,0.06); border: 1px solid ${S.border};
    color: ${S.text}; border-radius: 8px; padding: 10px 14px;
    font-family: 'DM Sans', sans-serif; font-size: 0.88rem; width: 100%;
    transition: border-color 0.2s;
  }
  input:focus, select:focus, textarea:focus { outline: none; border-color: ${S.goldDim}; }
  select option { background: ${S.surface}; }
  textarea { resize: vertical; min-height: 80px; }
  label { font-size: 0.78rem; color: ${S.muted}; margin-bottom: 5px; display: block; text-transform: uppercase; letter-spacing: 0.5px; }
  @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
  .fade { animation: fadeIn 0.3s ease; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .spinner { border: 2px solid ${S.border}; border-top-color: ${S.gold}; border-radius: 50%; width: 20px; height: 20px; animation: spin 0.7s linear infinite; display: inline-block; }
`


const RatingsPage = () => {
    
    
    // ── RATINGS PAGE ──────────────────────────────────────────────────────────────
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getMovies({ sort: 'rating' }).then(r => {
      if (r.success) setMovies(r.data.filter(m => m.ratingCount > 0))
      setLoading(false)
    })
  }, [])

  if (loading) return <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ width: 36, height: 36, borderWidth: 3 }} /></div>

  return (
    <div className="fade">
      <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', marginBottom: 24 }}>
        Ratings <span style={{ color: S.gold }}>Leaderboard</span>
      </h2>
      {movies.length === 0 ? (
        <p style={{ color: S.muted, textAlign: 'center', padding: 40 }}>No ratings submitted yet from the frontend.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {movies.map((m, i) => {
            const avg = m.avgRating || 0
            const pct = m.ratingPercent || 0
            const stars = Math.round(avg)
            return (
              <div key={m._id} style={{ background: S.surface, borderRadius: 12, padding: '18px 22px', border: `1px solid ${S.border}`, display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', color: i < 3 ? S.gold : S.muted, minWidth: 36 }}>#{i + 1}</span>
                {m.posterUrl && <img src={m.posterUrl} style={{ width: 44, height: 62, objectFit: 'cover', borderRadius: 6 }} alt="" />}
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 2 }}>{m.title}</div>
                  <div style={{ color: S.muted, fontSize: '0.78rem' }}>{m.year} · {m.genre}</div>
                  <div style={{ color: S.gold, marginTop: 4, fontSize: '1rem' }}>
                    {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
                    <span style={{ color: S.muted, fontSize: '0.78rem', marginLeft: 8 }}>avg {avg}/5</span>
                  </div>
                </div>
                <div style={{ minWidth: 200, flex: 2 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 6 }}>
                    <span style={{ color: S.muted }}>{m.ratingCount} vote{m.ratingCount !== 1 ? 's' : ''}</span>
                    <span style={{ color: S.gold, fontWeight: 700, fontSize: '1.1rem' }}>{pct}%</span>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 6, height: 10, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(90deg,${S.goldDim},${S.gold})`, borderRadius: 6 }} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
 
  )
}

export default RatingsPage