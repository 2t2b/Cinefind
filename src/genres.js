// TMDB genre ids -> short names (the same ids the mock data uses).
export const GENRE_NAMES = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy', 80: 'Crime',
  99: 'Documentary', 18: 'Drama', 10751: 'Family', 14: 'Fantasy', 36: 'History',
  27: 'Horror', 10402: 'Music', 9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi',
  53: 'Thriller', 10752: 'War', 37: 'Western',
};

export const genreLine = (ids = [], max = 2) =>
  ids.map((id) => GENRE_NAMES[id]).filter(Boolean).slice(0, max).join(', ');
