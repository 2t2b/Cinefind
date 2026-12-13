import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput } from 'react-native';
import PagedGrid from '../components/PagedGrid';
import { api } from '../api/tmdb';
import { Screen, useLayout } from '../layout';

export default function SearchScreen() {
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  const { pad } = useLayout();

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
        placeholderTextColor="#8DA0AE"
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
    backgroundColor: '#223240',
    borderWidth: 1,
    borderColor: '#2E4252',
    color: '#EEF3F6',
    fontSize: 16,
  },
  hint: { 
    color: '#8DA0AE', 
    textAlign: 'center', 
    marginTop: 40 
  },
});
