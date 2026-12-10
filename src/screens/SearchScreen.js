import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput } from 'react-native';
import PagedGrid from '../components/PagedGrid';
import { api } from '../api/tmdb';
import { Screen, useLayout } from '../layout';
import { colors } from '../theme';

export default function SearchScreen() {
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  const { pad } = useLayout();

  // Wait for a pause in typing before searching
  useEffect(() => {
    const t = setTimeout(() => setQuery(text.trim()), 400);
    return () => clearTimeout(t);
  }, [text]);

  return (
    <Screen>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Search movies by title"
        placeholderTextColor={colors.muted}
        style={[styles.input, { margin: pad, marginBottom: 0 }]}
        returnKeyType="search"
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      {query ? (
        <PagedGrid fetchPage={(p) => api.search(query, p)} resetKey={query} />
      ) : (
        <Text style={styles.hint}>Type a title to start searching.</Text>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    color: colors.text,
    fontSize: 16,
  },
  hint: { color: colors.muted, textAlign: 'center', marginTop: 40 },
});
