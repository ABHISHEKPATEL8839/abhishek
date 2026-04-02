import { useState, useEffect, useCallback } from 'react'
import api from '../ApI'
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
 const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast({ msg: '', type: '' }), 3000)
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
 


export {Toast,Btn,Badge,StarBar,StatCard,showToast}






