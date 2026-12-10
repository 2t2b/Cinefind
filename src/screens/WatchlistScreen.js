import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import MovieCard from '../components/MovieCard';
import { useWatchlist } from '../context/WatchlistContext';
import { Screen, useLayout } from '../layout';
import { colors } from '../theme';

export default function WatchlistScreen() {
  const { items } = useWatchlist();
  const { cols, gap, pad, gridCard } = useLayout();

  return (
    <Screen>
      <FlatList
        key={cols}
        data={items}
        numColumns={cols}
        keyExtractor={(m) => String(m.id)}
        contentContainerStyle={{ padding: pad, flexGrow: 1 }}
        columnWrapperStyle={{ gap, marginBottom: 20 }}
        renderItem={({ item }) => <MovieCard movie={item} width={gridCard} />}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Your watchlist is empty. Open a movie and tap “Add to watchlist” to save it here.
          </Text>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: { color: colors.muted, textAlign: 'center', marginTop: 60, lineHeight: 22 },
});
