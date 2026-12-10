import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import MovieCard from './MovieCard';
import { useLayout } from '../layout';
import { colors } from '../theme';

// Infinite-scrolling poster grid. `fetchPage(page)` must return a list response.
// Change `resetKey` to start over (new search term, new genre, ...).
export default function PagedGrid({ fetchPage, resetKey }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const s = useRef({ page: 0, total: 1, busy: false, token: 0 });
  const { cols, gap, pad, gridCard } = useLayout();

  const load = useCallback(
    async (reset = false) => {
      const st = s.current;
      if (!reset && (st.busy || st.page >= st.total)) return;
      if (reset) {
        st.token += 1;
        st.page = 0;
        st.total = 1;
      }
      const token = st.token;
      st.busy = true;
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPage(st.page + 1);
        if (token !== st.token) return;
        st.page = data.page;
        st.total = Math.min(data.total_pages, 500);
        setItems((prev) =>
          reset
            ? data.results
            : [...prev, ...data.results.filter((m) => !prev.some((p) => p.id === m.id))]
        );
      } catch (e) {
        if (token === st.token) setError(e.message);
      } finally {
        if (token === st.token) {
          st.busy = false;
          setLoading(false);
        }
      }
    },
    [fetchPage]
  );

  useEffect(() => {
    setItems([]);
    load(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  return (
    <FlatList
      key={cols}
      data={items}
      numColumns={cols}
      keyExtractor={(m) => String(m.id)}
      contentContainerStyle={{ padding: pad }}
      columnWrapperStyle={{ gap, marginBottom: 20 }}
      renderItem={({ item }) => <MovieCard movie={item} width={gridCard} />}
      onEndReached={() => load(false)}
      onEndReachedThreshold={0.6}
      ListFooterComponent={loading ? <ActivityIndicator color={colors.accent} style={{ margin: 16 }} /> : <View />}
      ListEmptyComponent={
        !loading ? (
          <Text style={styles.msg}>{error ? `Something went wrong: ${error}` : 'No movies found.'}</Text>
        ) : null
      }
    />
  );
}

const styles = StyleSheet.create({
  msg: { color: colors.muted, textAlign: 'center', marginTop: 40 },
});
