import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWatchlist } from '../context/WatchlistContext';
import { colors } from '../theme';

const MAIN = [
  { name: 'Home', label: 'Home', icon: 'home-outline' },
  { name: 'Trending', label: 'Trending Movies', icon: 'flame-outline' },
  { name: 'TopRated', label: 'Top Rated', icon: 'star-outline' },
  { name: 'Popular', label: 'Popular', icon: 'trending-up-outline' },
  { name: 'Collection', label: 'My Collection', icon: 'bookmark-outline', count: true },
];
const MORE = [
  { name: 'Genres', label: 'Browse Genres', icon: 'albums-outline' },
  { name: 'Search', label: 'Search', icon: 'search-outline' },
];

// The side menu is a normal screen shown as a transparent modal that slides in from the left.
export default function MenuScreen({ navigation }) {
  const { items } = useWatchlist();

  // The screen under the menu is the "active" one.
  const { routes, index } = navigation.getState();
  const active = routes[index - 1]?.name;

  const go = (name) => (name === active ? navigation.goBack() : navigation.replace(name));

  const renderItem = (it) => {
    const on = it.name === active;
    return (
      <Pressable key={it.name} onPress={() => go(it.name)} style={[styles.item, on && styles.itemOn]}>
        <Ionicons name={it.icon} size={20} color={on ? colors.text : colors.muted} />
        <Text style={[styles.label, on && { color: colors.text }]}>{it.label}</Text>
        {it.count && <Text style={styles.count}>{items.length}</Text>}
      </Pressable>
    );
  };

  return (
    <View style={styles.root}>
      <View style={styles.panel}>
        <ScrollView>
          {/* Buttons are for show only (no login yet) */}
          <View style={styles.auth}>
            <Pressable style={[styles.authBtn, styles.login]} accessibilityRole="button">
              <Text style={styles.loginText}>Login</Text>
            </Pressable>
            <Pressable style={[styles.authBtn, styles.signup]} accessibilityRole="button">
              <Text style={styles.signupText}>Sign up</Text>
            </Pressable>
          </View>
          {MAIN.map(renderItem)}
          <View style={styles.divider} />
          {MORE.map(renderItem)}
        </ScrollView>
      </View>
      {/* Tapping the dark area closes the menu */}
      <Pressable style={{ flex: 1 }} onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.55)' },
  panel: { width: 250, backgroundColor: colors.sidebar },
  auth: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, paddingTop: 56, paddingBottom: 24, borderBottomWidth: 1, borderBottomColor: colors.line, marginBottom: 12 },
  authBtn: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 6, borderWidth: 1.5, borderColor: colors.coral },
  login: { backgroundColor: 'transparent' },
  loginText: { color: colors.coral, fontWeight: '700', fontSize: 14 },
  signup: { backgroundColor: colors.coral },
  signupText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 20 },
  itemOn: { backgroundColor: colors.surface },
  label: { flex: 1, color: colors.muted, fontSize: 15 },
  count: { color: colors.muted, fontSize: 13 },
  divider: { height: 1, backgroundColor: colors.line, marginVertical: 12 },
});
