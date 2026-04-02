import { useState, useEffect } from 'react'
import api from '../../ApI'
import { StatCard } from '../Allcode'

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

const Dashboard = () => {
    // ── DASHBOARD PAGE ────────────────────────────────────────────────────────────

  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getStats().then(r => { if (r.success) setStats(r.data); setLoading(false) })
  }, [])

  if (loading) return <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ width: 36, height: 36, borderWidth: 3 }} /></div>
  if (!stats) return <p style={{ color: S.muted, textAlign: 'center', padding: 40 }}>⚠️ Could not load stats. Is the backend running?</p>

  return (
    <div className="fade">
      <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', marginBottom: 24 }}>
        Dashboard <span style={{ color: S.gold }}>Overview</span>
      </h2>

      {/* Stat Cards */}
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 32 }}>
        <StatCard icon="🎬" label="Total Movies" value={stats.totalMovies} />
        <StatCard icon="⭐" label="Total Ratings" value={stats.totalRatings} color={S.success} />
        <StatCard icon="🔥" label="Trending" value={stats.trendingMovies} color="#e07a5a" />
        <StatCard icon="🌟" label="Featured" value={stats.featuredMovies} color="#7a8fe0" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Top Rated */}
        <div style={{ background: S.surface, borderRadius: 12, padding: 22, border: `1px solid ${S.border}` }}>
          <h3 style={{ fontSize: '1rem', marginBottom: 18, color: S.gold }}>🏆 Top Rated Movies</h3>
          {stats.topRated.length === 0 ? <p style={{ color: S.muted, fontSize: '0.85rem' }}>No ratings yet</p> :
            stats.topRated.map((m, i) => {
              const avg = m.ratingCount > 0 ? (m.totalStars / m.ratingCount).toFixed(1) : 0
              const pct = Math.round((avg / 5) * 100)
              return (
                <div key={m._id} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <span style={{ color: S.goldDim, fontWeight: 700, width: 20, fontSize: '0.85rem' }}>#{i + 1}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.85rem', marginBottom: 4 }}>{m.title}</div>
                    <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 4, height: 5 }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(90deg,${S.goldDim},${S.gold})`, borderRadius: 4 }} />
                    </div>
                  </div>
                  <span style={{ color: S.gold, fontWeight: 700, fontSize: '0.85rem', minWidth: 40 }}>{pct}%</span>
                  <span style={{ color: S.muted, fontSize: '0.72rem' }}>{m.ratingCount}v</span>
                </div>
              )
            })
          }
        </div>

        {/* Genre Breakdown */}
        <div style={{ background: S.surface, borderRadius: 12, padding: 22, border: `1px solid ${S.border}` }}>
          <h3 style={{ fontSize: '1rem', marginBottom: 18, color: S.gold }}>🎭 Genre Breakdown</h3>
          {stats.genreBreakdown.slice(0, 8).map(g => (
            <div key={g._id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: '0.82rem', width: 100, color: S.text }}>{g._id}</span>
              <div style={{ flex: 1, background: 'rgba(255,255,255,0.07)', borderRadius: 4, height: 5 }}>
                <div style={{ height: '100%', width: `${(g.count / stats.totalMovies) * 100}%`, background: S.goldDim, borderRadius: 4 }} />
              </div>
              <span style={{ color: S.muted, fontSize: '0.75rem', minWidth: 20 }}>{g.count}</span>
            </div>
          ))}
        </div>

        {/* Recent Ratings */}
        <div style={{ background: S.surface, borderRadius: 12, padding: 22, border: `1px solid ${S.border}`, gridColumn: '1/-1' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: 18, color: S.gold }}>🕐 Recent Ratings</h3>
          {stats.recentRatings.length === 0 ? <p style={{ color: S.muted, fontSize: '0.85rem' }}>No ratings submitted yet</p> :
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
              {stats.recentRatings.map(r => (
                <div key={r._id} style={{ background: S.bg3, borderRadius: 8, padding: '10px 14px', border: `1px solid ${S.border}` }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: 2 }}>{r.movieId?.title || 'Unknown'}</div>
                  <div style={{ color: S.gold, fontSize: '0.9rem' }}>{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
                  <div style={{ color: S.muted, fontSize: '0.72rem', marginTop: 2 }}>{new Date(r.createdAt).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          }
        </div>
      </div>
    </div>
 
  )
}

export default Dashboard