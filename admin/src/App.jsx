import { useState, useEffect, useCallback } from 'react'
import { api } from './api.js'

const GENRES = ['Action','Animation','Biography','Comedy','Crime','Documentary','Drama','Fantasy','Horror','Romance','Sci-Fi','Thriller','War Drama','Adventure']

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

// ── SMALL COMPONENTS ─────────────────────────────────────────────────────────
function StatCard({ label, value, icon, color }) {
  return (
    <div style={{ background: S.surface, borderRadius: 12, padding: '20px 22px', border: `1px solid ${S.border}`, flex: 1, minWidth: 150 }}>
      <div style={{ fontSize: '1.8rem', marginBottom: 6 }}>{icon}</div>
      <div style={{ fontSize: '1.9rem', fontWeight: 700, color: color || S.gold, fontFamily: 'Playfair Display, serif' }}>{value}</div>
      <div style={{ fontSize: '0.8rem', color: S.muted, marginTop: 2 }}>{label}</div>
    </div>
  )
}

function StarBar({ percent, count, avg }) {
  return (
    <div style={{ minWidth: 160 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: S.muted, marginBottom: 4 }}>
        <span style={{ color: S.gold, fontWeight: 700 }}>{avg > 0 ? `★ ${avg}` : '–'}</span>
        <span>{percent > 0 ? `${percent}%` : '–'}</span>
      </div>
      <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 4, height: 6, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${percent}%`, background: `linear-gradient(90deg, ${S.goldDim}, ${S.gold})`, borderRadius: 4, transition: 'width 0.6s ease' }} />
      </div>
      <div style={{ fontSize: '0.7rem', color: S.muted, marginTop: 3 }}>{count} vote{count !== 1 ? 's' : ''}</div>
    </div>
  )
}

function Badge({ children, color = S.gold }) {
  return <span style={{ background: `${color}22`, color, border: `1px solid ${color}44`, borderRadius: 4, fontSize: '0.68rem', padding: '2px 8px', fontWeight: 700, whiteSpace: 'nowrap' }}>{children}</span>
}

function Btn({ children, onClick, variant = 'primary', disabled, small, style = {} }) {
  const styles = {
    primary: { background: S.gold, color: '#000', border: 'none' },
    danger:  { background: 'transparent', color: S.danger, border: `1px solid ${S.danger}44` },
    outline: { background: 'transparent', color: S.text, border: `1px solid ${S.border}` },
    success: { background: S.success, color: '#000', border: 'none' },
  }
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...styles[variant], borderRadius: 7, padding: small ? '6px 14px' : '10px 22px',
      fontSize: small ? '0.78rem' : '0.88rem', cursor: disabled ? 'not-allowed' : 'pointer',
      fontFamily: 'DM Sans, sans-serif', fontWeight: 600, transition: 'opacity 0.2s',
      opacity: disabled ? 0.5 : 1, ...style
    }}>{children}</button>
  )
}

function Toast({ msg, type }) {
  if (!msg) return null
  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
      background: type === 'error' ? S.danger : S.success,
      color: '#fff', padding: '12px 22px', borderRadius: 10,
      fontWeight: 600, fontSize: '0.88rem', boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
      animation: 'fadeIn 0.3s ease'
    }}>{msg}</div>
  )
}

// ── MOVIE FORM ────────────────────────────────────────────────────────────────
function MovieForm({ movie, onSave, onCancel, loading }) {
  const empty = { title:'', year: new Date().getFullYear(), genre:'Action', description:'', posterUrl:'', director:'', duration:'', imdbRating:0, isFeatured:false, isTrending:false, isNew:false }
  const [form, setForm] = useState(movie || empty)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="fade" style={{ background: S.bg3, borderRadius: 14, padding: 28, border: `1px solid rgba(232,185,90,0.15)` }}>
      <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', marginBottom: 22, color: S.gold }}>
        {movie ? '✏️ Edit Movie' : '➕ Add New Movie'}
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ gridColumn: '1/-1' }}>
          <label>Movie Title *</label>
          <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Oppenheimer" />
        </div>
        <div>
          <label>Year *</label>
          <input type="number" value={form.year} onChange={e => set('year', e.target.value)} min="1900" max="2030" />
        </div>
        <div>
          <label>Genre *</label>
          <select value={form.genre} onChange={e => set('genre', e.target.value)}>
            {GENRES.map(g => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label>Director</label>
          <input value={form.director} onChange={e => set('director', e.target.value)} placeholder="e.g. Christopher Nolan" />
        </div>
        <div>
          <label>Duration</label>
          <input value={form.duration} onChange={e => set('duration', e.target.value)} placeholder="e.g. 2h 30m" />
        </div>
        <div>
          <label>IMDb Rating (0–10)</label>
          <input type="number" value={form.imdbRating} onChange={e => set('imdbRating', e.target.value)} min="0" max="10" step="0.1" />
        </div>
        <div style={{ gridColumn: '1/-1' }}>
          <label>Poster URL</label>
          <input value={form.posterUrl} onChange={e => set('posterUrl', e.target.value)} placeholder="https://..." />
        </div>
        <div style={{ gridColumn: '1/-1' }}>
          <label>Description</label>
          <textarea value={form.description} onChange={e => set('description', e.target.value)} placeholder="Movie description..." />
        </div>
        <div style={{ gridColumn: '1/-1', display: 'flex', gap: 24 }}>
          {[['isFeatured','⭐ Featured'],['isTrending','🔥 Trending'],['isNew','🆕 New']].map(([key, label]) => (
            <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, textTransform: 'none', cursor: 'pointer', color: form[key] ? S.gold : S.muted }}>
              <input type="checkbox" checked={form[key]} onChange={e => set(key, e.target.checked)}
                style={{ width: 16, height: 16, accentColor: S.gold, cursor: 'pointer' }} />
              {label}
            </label>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
        <Btn onClick={() => onSave(form)} disabled={loading || !form.title}>
          {loading ? <span className="spinner" /> : movie ? 'Update Movie' : 'Add Movie'}
        </Btn>
        <Btn variant="outline" onClick={onCancel}>Cancel</Btn>
      </div>
    </div>
  )
}

// ── DASHBOARD PAGE ────────────────────────────────────────────────────────────
function Dashboard() {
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

// ── MOVIES PAGE ───────────────────────────────────────────────────────────────
function MoviesPage({ showToast }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [formMode, setFormMode] = useState(null) // null | 'add' | {movie}
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [genreFilter, setGenreFilter] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    const params = {}
    if (search) params.search = search
    if (genreFilter) params.genre = genreFilter
    const r = await api.getMovies(params)
    if (r.success) setMovies(r.data)
    setLoading(false)
  }, [search, genreFilter])

  useEffect(() => { load() }, [load])

  const handleSave = async (form) => {
    setSaving(true)
    let r
    if (formMode._id) {
      r = await api.updateMovie(formMode._id, form)
    } else {
      r = await api.createMovie(form)
    }
    setSaving(false)
    if (r.success) {
      showToast(r.message, 'success')
      setFormMode(null)
      load()
    } else {
      showToast(r.message || 'Error', 'error')
    }
  }

  const handleDelete = async (id) => {
    const r = await api.deleteMovie(id)
    setConfirmDelete(null)
    if (r.success) { showToast(r.message, 'success'); load() }
    else showToast(r.message, 'error')
  }

  return (
    <div className="fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem' }}>
          Movies <span style={{ color: S.gold }}>Library</span>
        </h2>
        <Btn onClick={() => setFormMode({})}>+ Add Movie</Btn>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 22, flexWrap: 'wrap' }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search movies..." style={{ maxWidth: 260 }} />
        <select value={genreFilter} onChange={e => setGenreFilter(e.target.value)} style={{ maxWidth: 180 }}>
          <option value="">All Genres</option>
          {GENRES.map(g => <option key={g}>{g}</option>)}
        </select>
        <Btn variant="outline" onClick={() => { setSearch(''); setGenreFilter('') }} small>Clear</Btn>
      </div>

      {/* Add/Edit Form */}
      {formMode !== null && (
        <div style={{ marginBottom: 28 }}>
          <MovieForm movie={formMode._id ? formMode : null} onSave={handleSave} onCancel={() => setFormMode(null)} loading={saving} />
        </div>
      )}

      {/* Delete Confirm */}
      {confirmDelete && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: S.bg3, borderRadius: 14, padding: 32, border: `1px solid ${S.danger}44`, maxWidth: 360, textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: 12 }}>🗑️</div>
            <h3 style={{ marginBottom: 8 }}>Delete "{confirmDelete.title}"?</h3>
            <p style={{ color: S.muted, fontSize: '0.85rem', marginBottom: 22 }}>This will also delete all ratings. Cannot be undone.</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <Btn variant="danger" onClick={() => handleDelete(confirmDelete._id)}>Yes, Delete</Btn>
              <Btn variant="outline" onClick={() => setConfirmDelete(null)}>Cancel</Btn>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}><div className="spinner" style={{ width: 36, height: 36, borderWidth: 3 }} /></div>
      ) : movies.length === 0 ? (
        <p style={{ color: S.muted, textAlign: 'center', padding: 40 }}>No movies found.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${S.border}` }}>
                {['Poster','Title','Year','Genre','IMDb','User Rating','Flags','Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 12px', textAlign: 'left', color: S.muted, fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {movies.map(m => (
                <tr key={m._id} style={{ borderBottom: `1px solid ${S.border}`, transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = S.surface}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '10px 12px' }}>
                    {m.posterUrl
                      ? <img src={m.posterUrl} alt="" style={{ width: 38, height: 54, objectFit: 'cover', borderRadius: 5 }} />
                      : <div style={{ width: 38, height: 54, background: S.surface, borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🎬</div>}
                  </td>
                  <td style={{ padding: '10px 12px', fontWeight: 600, maxWidth: 180 }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.title}</div>
                    {m.director && <div style={{ color: S.muted, fontSize: '0.75rem', marginTop: 2 }}>{m.director}</div>}
                  </td>
                  <td style={{ padding: '10px 12px', color: S.muted }}>{m.year}</td>
                  <td style={{ padding: '10px 12px' }}><Badge>{m.genre}</Badge></td>
                  <td style={{ padding: '10px 12px', color: S.gold, fontWeight: 700 }}>★ {m.imdbRating || '–'}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <StarBar percent={m.ratingPercent || 0} count={m.ratingCount || 0} avg={m.avgRating || 0} />
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {m.isFeatured && <Badge color="#7a8fe0">⭐ Featured</Badge>}
                      {m.isTrending && <Badge color="#e07a5a">🔥 Trending</Badge>}
                      {m.isNew && <Badge color={S.success}>🆕 New</Badge>}
                    </div>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Btn small variant="outline" onClick={() => setFormMode(m)}>Edit</Btn>
                      <Btn small variant="danger" onClick={() => setConfirmDelete(m)}>Delete</Btn>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ── RATINGS PAGE ──────────────────────────────────────────────────────────────
function RatingsPage() {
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

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('dashboard')
  const [toast, setToast] = useState({ msg: '', type: '' })

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast({ msg: '', type: '' }), 3000)
  }

  return (
    <>
      <style>{css}</style>
      <div style={{ display: 'flex', minHeight: '100vh' }}>

        {/* SIDEBAR */}
        <aside style={{ width: 230, background: S.bg2, borderRight: `1px solid ${S.border}`, display: 'flex', flexDirection: 'column', padding: '28px 0', position: 'sticky', top: 0, height: '100vh', flexShrink: 0 }}>
          <div style={{ padding: '0 24px 28px', borderBottom: `1px solid ${S.border}` }}>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.4rem', color: S.gold }}>CineVault</div>
            <div style={{ fontSize: '0.72rem', color: S.muted, letterSpacing: '1px', textTransform: 'uppercase', marginTop: 2 }}>Admin Panel</div>
          </div>
          <nav style={{ padding: '18px 12px', flex: 1 }}>
            {[
              { id: 'dashboard', icon: '📊', label: 'Dashboard' },
              { id: 'movies', icon: '🎬', label: 'Movies' },
              { id: 'ratings', icon: '⭐', label: 'Ratings' },
            ].map(item => (
              <button key={item.id} onClick={() => setPage(item.id)} style={{
                display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                padding: '11px 14px', borderRadius: 8, border: 'none', cursor: 'pointer',
                background: page === item.id ? `${S.gold}18` : 'transparent',
                color: page === item.id ? S.gold : S.muted,
                fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem', fontWeight: page === item.id ? 700 : 400,
                marginBottom: 4, transition: 'all 0.2s',
                borderLeft: page === item.id ? `3px solid ${S.gold}` : '3px solid transparent'
              }}>
                <span>{item.icon}</span> {item.label}
              </button>
            ))}
          </nav>
          <div style={{ padding: '16px 24px', borderTop: `1px solid ${S.border}` }}>
            <a href="http://localhost:5500" target="_blank" rel="noreferrer"
              style={{ color: S.muted, fontSize: '0.78rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
              🌐 View Frontend →
            </a>
          </div>
        </aside>

        {/* MAIN */}
        <main style={{ flex: 1, padding: '36px 32px', overflowY: 'auto', maxWidth: '100%' }}>
          {page === 'dashboard' && <Dashboard />}
          {page === 'movies' && <MoviesPage showToast={showToast} />}
          {page === 'ratings' && <RatingsPage />}
        </main>
      </div>

      <Toast msg={toast.msg} type={toast.type} />
    </>
  )
}
