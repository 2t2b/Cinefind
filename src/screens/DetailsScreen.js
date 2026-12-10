import React from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MovieRow from '../components/MovieRow';
import PosterArt, { paletteFor } from '../components/PosterArt';
import { api, imageUrl } from '../api/tmdb';
import { useAsync } from '../hooks';
import { useWatchlist } from '../context/WatchlistContext';
import { Screen, useLayout } from '../layout';
import { colors, display } from '../theme';

const runtime = (m) => (m ? `${Math.floor(m / 60)}h ${m % 60}m` : null);

export default function DetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const { data: movie, loading, error } = useAsync(() => api.details(id), [id]);
  const { has, toggle } = useWatchlist();
  const { wide, pad } = useLayout();

  if (loading)
    return (
      <Screen>
        <ActivityIndicator color={colors.accent} style={{ marginTop: 40 }} />
      </Screen>
    );
  if (error)
    return (
      <Screen>
        <Text style={styles.muted}>Couldn’t load this movie.</Text>
      </Screen>
    );

  const saved = has(movie.id);
  const backdrop = imageUrl(movie.backdrop_path, 'w780');
  const poster = imageUrl(movie.poster_path, 'w342');
  const pw = wide ? 200 : 110;
  const ph = pw * 1.5;
  const facts = [
    movie.release_date?.slice(0, 4),
    runtime(movie.runtime),
    movie.vote_average
      ? `★ ${movie.vote_average.toFixed(1)} (${movie.vote_count.toLocaleString()} votes)`
      : null,
  ].filter(Boolean);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {backdrop ? (
          <Image source={{ uri: backdrop }} style={[styles.banner, wide && { height: 260 }]} />
        ) : (
          <View style={[styles.banner, { backgroundColor: paletteFor(movie.id)[0] }, wide && { height: 260 }]} />
        )}

        <View style={[styles.top, { paddingHorizontal: pad, marginTop: -ph * 0.35 }]}>
          {poster ? (
            <Image source={{ uri: poster }} style={{ width: pw, height: ph, borderRadius: 8 }} />
          ) : (
            <PosterArt movie={movie} width={pw} height={ph} />
          )}
          <View style={{ flex: 1, justifyContent: 'flex-end', paddingBottom: 4 }}>
            <Text style={[styles.title, wide && { fontSize: 36 }]}>{movie.title}</Text>
            {!!movie.tagline && <Text style={styles.tagline}>{movie.tagline}</Text>}
            <Text style={styles.muted}>{facts.join('   ')}</Text>
          </View>
        </View>

        <View style={[styles.chips, { paddingHorizontal: pad }]}>
          {movie.genres.map((g) => (
            <Pressable
              key={g.id}
              style={styles.chip}
              onPress={() =>
                navigation.navigate('MovieList', { title: g.name, kind: 'genre', genreId: g.id })
              }
            >
              <Text style={styles.chipText}>{g.name}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          onPress={() => toggle(movie)}
          style={[styles.button, { marginHorizontal: pad }, wide && { alignSelf: 'flex-start', paddingHorizontal: 28 }, saved && styles.buttonSaved]}
          accessibilityRole="button"
        >
          <Ionicons name={saved ? 'checkmark' : 'bookmark-outline'} size={18} color={saved ? colors.accent : colors.bg} />
          <Text style={[styles.buttonText, saved && { color: colors.accent }]}>
            {saved ? 'In your watchlist' : 'Add to watchlist'}
          </Text>
        </Pressable>

        <Text style={[styles.heading, { paddingHorizontal: pad }]}>Overview</Text>
        <Text style={[styles.overview, { paddingHorizontal: pad }, wide && { maxWidth: 760 }]}>
          {movie.overview || 'No description available.'}
        </Text>

        <View style={{ marginTop: 32 }}>
          <MovieRow title="More like this" fetcher={() => api.recommendations(id)} deps={[id]} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: { color: colors.muted, fontSize: 13 },
  banner: { width: '100%', height: 150, backgroundColor: colors.surface, opacity: 0.9 },
  top: { flexDirection: 'row', gap: 16 },
  title: { color: colors.text, fontSize: 26, fontFamily: display, fontWeight: '700', marginBottom: 4 },
  tagline: { color: colors.muted, fontStyle: 'italic', marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 18 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14, borderWidth: 1, borderColor: colors.line },
  chipText: { color: colors.text, fontSize: 13 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
    paddingVertical: 13,
    borderRadius: 10,
    backgroundColor: colors.accent,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  buttonSaved: { backgroundColor: 'transparent' },
  buttonText: { color: colors.bg, fontWeight: '700', fontSize: 15 },
  heading: { color: colors.text, fontSize: 20, fontFamily: display, fontWeight: '700', marginTop: 26 },
  overview: { color: colors.text, lineHeight: 23, marginTop: 8, opacity: 0.9, fontSize: 15 },
});
