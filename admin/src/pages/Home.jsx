import { useState } from 'react'
import Dashboard from './Dasbord'
import { Toast  } from '../Allcode'
import MoviesPage from './Movie'
import RatingsPage from './rating'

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

const Home = () => {
    // ── MAIN APP ──────────────────────────────────────────────────────────────────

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

  

export default Home