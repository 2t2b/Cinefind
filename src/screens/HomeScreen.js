import React, { useMemo } from 'react';
import { ActivityIndicator, SectionList, Text, View } from 'react-native';
import Hero from '../components/Hero';
import { Rail, SectionHeader } from '../components/MovieRow';
import { api, USE_MOCK } from '../api/tmdb';
import { useAsync } from '../hooks';
import { useWatchlist } from '../context/WatchlistContext';
import { Screen, useLayout } from '../layout';
import { colors } from '../theme';

export default function HomeScreen({ navigation }) {
  const { items, has, toggle } = useWatchlist();
  const { pad } = useLayout();
  const latest = items[0]; // most recently saved movie drives recommendations
  const trending = useAsync(() => api.trending(), []);
  const featured = trending.data?.results?.[0];

  // Each section holds one row; the row is a horizontal FlatList.
  const sections = useMemo(() => {
    const list = [];
    if (trending.data) {
      list.push({
        key: 'trending',
        title: 'Trending this week',
        fetcher: () => Promise.resolve(trending.data),
        deps: [trending.data],
        onSeeAll: () => navigation.navigate('Trending'),
      });
    }
    list.push(
      { key: 'popular', title: 'Popular', fetcher: () => api.popular(1), deps: [], onSeeAll: () => navigation.navigate('Popular') },
      { key: 'top', title: 'Top rated', fetcher: () => api.topRated(1), deps: [], onSeeAll: () => navigation.navigate('TopRated') },
      {
        key: 'rec',
        title: latest ? `Because you saved ${latest.title}` : 'Recommended for you',
        fetcher: () => (latest ? api.recommendations(latest.id) : api.discover()),
        deps: [latest?.id],
      }
    );
    return list.map((s) => ({ ...s, data: [s.key] }));
  }, [trending.data, latest?.id, navigation]);

  const header = (
    <View style={{ paddingTop: 8 }}>
      {trending.loading ? (
        <ActivityIndicator color={colors.accent} style={{ height: 300 }} />
      ) : featured ? (
        <Hero
          movie={featured}
          saved={has(featured.id)}
          onOpen={() => navigation.navigate('Details', { id: featured.id })}
          onToggle={() => toggle(featured)}
        />
      ) : (
        <Text style={{ color: colors.muted, paddingHorizontal: pad, marginBottom: 18 }}>
          Couldn’t load featured movies.
        </Text>
      )}
      {USE_MOCK && (
        <Text style={{ color: colors.muted, fontSize: 13, paddingHorizontal: pad, marginBottom: 12 }}>
          Showing sample movies. Real TMDB data comes next.
        </Text>
      )}
    </View>
  );

  return (
    <Screen>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item}
        ListHeaderComponent={header}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => <SectionHeader title={section.title} onSeeAll={section.onSeeAll} />}
        renderItem={({ section }) => <Rail fetcher={section.fetcher} deps={section.deps} />}
        SectionSeparatorComponent={() => <View style={{ height: 22 }} />}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </Screen>
  );
}
