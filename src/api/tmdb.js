// Add your TMDB API Read Access Token to .env as EXPO_PUBLIC_TMDB_API_KEY.
const BASE = 'https://api.themoviedb.org/3';
const IMG = 'https://image.tmdb.org/t/p';
const KEY = process.env.EXPO_PUBLIC_TMDB_API_KEY;

async function get(path, params = {}) {
  if (!KEY) throw new Error('Missing EXPO_PUBLIC_TMDB_API_KEY in .env');
  const qs = new URLSearchParams({ language: 'en-US', ...params });
  const res = await fetch(`${BASE}${path}?${qs}`, {
    headers: { Authorization: `Bearer ${KEY}` },
  });
  if (!res.ok) throw new Error(`TMDB request failed (${res.status})`);
  return res.json();
}

export const imageUrl = (path, size = 'w342') => (path ? `${IMG}/${size}${path}` : null);

export const api = {
  trending: (page = 1) => get('/trending/movie/week', { page }),
  popular: (page = 1) => get('/movie/popular', { page }),
  topRated: (page = 1) => get('/movie/top_rated', { page }),
  search: (query, page = 1) => get('/search/movie', { query, page, include_adult: false }),
  details: (id) => get(`/movie/${id}`),
  recommendations: (id) => get(`/movie/${id}/recommendations`),
  genres: () => get('/genre/movie/list'),
  byGenre: (genreId, page = 1) =>
    get('/discover/movie', { with_genres: genreId, page, sort_by: 'popularity.desc' }),
  recommended: () =>
    get('/discover/movie', { sort_by: 'popularity.desc', 'vote_average.gte': 7, 'vote_count.gte': 500 }),
};
