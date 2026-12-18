// Server link. In Netlify set VITE_API_URL to the server site link + /api
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api').replace(/\/$/, '');
