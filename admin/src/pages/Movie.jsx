import { useState, useEffect, useCallback } from 'react'
import api from '../../ApI'
import { Btn,Badge,StarBar } from '../Allcode'
import MovieForm from './Movieform'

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


const MoviesPage = ({ showToast }) => {
    // ── MOVIES PAGE ───────────────────────────────────────────────────────────────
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

export default MoviesPage