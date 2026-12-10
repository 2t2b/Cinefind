import React from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { api } from '../api/tmdb';
import { useAsync } from '../hooks';
import { Screen, useLayout } from '../layout';
import { paletteFor } from '../components/PosterArt';
import { colors, display } from '../theme';

export default function GenresScreen({ navigation }) {
  const { data, loading, error } = useAsync(api.genres, []);
  const { genreCols, pad, gap } = useLayout();

  if (loading)
    return (
      <Screen>
        <ActivityIndicator color={colors.accent} style={{ marginTop: 40 }} />
      </Screen>
    );
  if (error)
    return (
      <Screen>
        <Text style={styles.msg}>Couldn’t load genres.</Text>
      </Screen>
    );

  return (
    <Screen>
      <FlatList
        key={genreCols}
        data={data.genres}
        numColumns={genreCols}
        keyExtractor={(g) => String(g.id)}
        contentContainerStyle={{ padding: pad }}
        columnWrapperStyle={{ gap, marginBottom: gap }}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.tile,
              { borderLeftColor: paletteFor(item.id)[1] },
              pressed && { opacity: 0.7 },
            ]}
            onPress={() =>
              navigation.navigate('MovieList', { title: item.name, kind: 'genre', genreId: item.id })
            }
          >
            <Text style={styles.name}>{item.name}</Text>
          </Pressable>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  msg: { color: colors.muted, textAlign: 'center', marginTop: 40 },
  tile: {
    flex: 1,
    height: 80,
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: colors.surface,
    borderLeftWidth: 4,
  },
  name: { color: colors.text, fontSize: 18, fontFamily: display, fontWeight: '600' },
});
