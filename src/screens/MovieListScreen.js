import PagedGrid from '../components/PagedGrid';
import { api } from '../api/tmdb';
import { Screen } from '../layout';

//grid screen for every poster
export default function MovieListScreen({ route }) {
  const { kind, genreId } = route.params;
  const fetchPage =
    kind === 'genre'
      ? (p) => api.byGenre(genreId, p)
      : kind === 'trending'
      ? (p) => api.trending(p)
      : kind === 'popular'
      ? (p) => api.popular(p)
      : (p) => api.topRated(p);

  return (
    <Screen>
      <PagedGrid fetchPage={fetchPage} resetKey={`${kind}-${genreId ?? ''}`} />
    </Screen>
  );
}
