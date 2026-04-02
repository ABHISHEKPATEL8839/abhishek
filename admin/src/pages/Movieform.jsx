import { useState, useEffect, useCallback } from 'react'
import { Btn } from '../Allcode'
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


const MovieForm= ({ movie, onSave, onCancel, loading }) => {
  
    
    // ── MOVIE FORM ────────────────────────────────────────────────────────────────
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

export default MovieForm