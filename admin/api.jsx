const BASE = 'http://localhost:5000/api';

let api = {
  // ── MOVIES ──────────────────────────────────────────────
  getMovies: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${BASE}/movies?${query}`).then(r => r.json());
  },
  getMovie: (id) => fetch(`${BASE}/movies/${id}`).then(r => r.json()),

  createMovie: (data) => fetch(`${BASE}/movies`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),

  updateMovie: (id, data) => fetch(`${BASE}/movies/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),

  deleteMovie: (id) => fetch(`${BASE}/movies/${id}`, {
    method: 'DELETE'
  }).then(r => r.json()),

  // ── STATS ────────────────────────────────────────────────
  getStats: () => fetch(`${BASE}/stats`).then(r => r.json()),
};
export default api