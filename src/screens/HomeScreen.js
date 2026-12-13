import { ActivityIndicator, ScrollView, Text } from 'react-native';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import { api } from '../api/tmdb';
import { useAsync } from '../hooks';
import { useWatchlist } from '../context/WatchlistContext';
import { Screen, useLayout } from '../layout';

export default function HomeScreen({ navigation }) {
  const { has, toggle } = useWatchlist();
  const { pad } = useLayout();
  const trending = useAsync(() => api.trending(), []);
  const featured = trending.data?.results?.[0];

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingTop: 8, paddingBottom: 30 }}>
        {/* 1. Featured movie */}
        {trending.loading ? (
          <ActivityIndicator color="#F28C28" style={{ height: 300 }} />
        ) : featured ? (
          <Hero
            movie={featured}
            saved={has(featured.id)}
            onOpen={() => navigation.navigate('Details', { id: featured.id })}
            onToggle={() => toggle(featured)}
          />
        ) : (
          <Text style={{ color: '#8DA0AE', paddingHorizontal: pad, marginBottom: 18 }}>
            Couldn’t load featured movies.
          </Text>
        )}

        {/* 2. Rows of posters */}
        {trending.data && (
          <MovieRow
            title="Trending this week"
            fetcher={() => Promise.resolve(trending.data)}
            deps={[trending.data]}
            onSeeAll={() => navigation.navigate('Trending')}
          />
        )}
        <MovieRow title="Popular" fetcher={() => api.popular(1)} onSeeAll={() => navigation.navigate('Popular')} />
        <MovieRow title="Top rated" fetcher={() => api.topRated(1)} onSeeAll={() => navigation.navigate('TopRated')} />
        <MovieRow title="Recommended for you" fetcher={() => api.recommended()} />
      </ScrollView>
    </Screen>
  );
}
