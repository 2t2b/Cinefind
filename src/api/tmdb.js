import { mockApi } from './mock';

// Set to false (and add EXPO_PUBLIC_TMDB_API_KEY to .env) to use real TMDB data.
export const USE_MOCK = true;

const BASE = 'https://api.themoviedb.org/3';
const IMG = 'https://image.tmdb.org/t/p';
const KEY = process.env.EXPO_PUBLIC_TMDB_API_KEY;

async function get(path, params = {}) {
  const qs = new URLSearchParams({ api_key: KEY, language: 'en-US', ...params });
  const res = await fetch(`${BASE}${path}?${qs}`);
  if (!res.ok) throw new Error(`TMDB request failed (${res.status})`);
  return res.json();
}

export const imageUrl = (path, size = 'w342') => (path ? `${IMG}/${size}${path}` : null);

const realApi = {
  trending: (page = 1) => get('/trending/movie/week', { page }),
  popular: (page = 1) => get('/movie/popular', { page }),
  topRated: (page = 1) => get('/movie/top_rated', { page }),
  search: (query, page = 1) => get('/search/movie', { query, page, include_adult: false }),
  details: (id) => get(`/movie/${id}`),
  recommendations: (id) => get(`/movie/${id}/recommendations`),
  genres: () => get('/genre/movie/list'),
  byGenre: (genreId, page = 1) =>
    get('/discover/movie', { with_genres: genreId, page, sort_by: 'popularity.desc' }),
  discover: () =>
    get('/discover/movie', { sort_by: 'vote_average.desc', 'vote_count.gte': 1000 }),
};

export const api = USE_MOCK ? mockApi : realApi;
