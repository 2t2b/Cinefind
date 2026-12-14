import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MovieCard from "./MovieCard";
import { BASE, headers } from "../api/tmdb";
import { useLayout } from "../layout";

export function SectionHeader({ title, onSeeAll }) {
  const { pad, wide } = useLayout();
  return (
    <View style={[styles.header, { paddingHorizontal: pad }]}>
      <Text style={[styles.heading, wide && { fontSize: 24 }]}>{title}</Text>
      {onSeeAll && (
        <Pressable onPress={onSeeAll} hitSlop={8}>
          <Text style={styles.link}>See all</Text>
        </Pressable>
      )}
    </View>
  );
}

// Round arrow button that floats over the edge of a row.
function Arrow({ side, top, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={side === "left" ? "Scroll left" : "Scroll right"}
      style={[
        styles.arrow,
        { top },
        side === "left" ? { left: 8 } : { right: 8 },
      ]}
    >
      <Ionicons
        name={side === "left" ? "chevron-back" : "chevron-forward"}
        size={22}
        color="#fff"
      />
    </Pressable>
  );
}

// Horizontal poster strip (a FlatList) that loads its movies from the TMDB `path`.
export function Rail({ path }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { pad, rowCard, wide } = useLayout();

  const list = useRef(null);
  const [x, setX] = useState(0); // how far the row is scrolled
  const [visible, setVisible] = useState(0); // width of the visible part
  const [total, setTotal] = useState(0); // width of all posters together

  // Load the movies for this row from TMDB
  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(false);
    fetch(`${BASE}${path}`, { headers })
      .then((res) => res.json())
      .then((data) => {
        if (!data.results) throw new Error(data.status_message);
        if (alive) setMovies(data.results);
      })
      .catch(() => alive && setError(true))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [path]);

  const scrollBy = (amount) =>
    list.current?.scrollToOffset({
      offset: Math.max(0, x + amount),
      animated: true,
    });

  if (loading)
    return <ActivityIndicator color="#F28C28" style={styles.state} />;
  if (error)
    return (
      <Text style={[styles.state, styles.error, { paddingHorizontal: pad }]}>
        Couldn’t load this list. Check your connection and API key.
      </Text>
    );

  const arrowTop = rowCard * 0.75 - 20; // middle of the poster
  return (
    <View>
      <FlatList
        ref={list}
        horizontal
        showsHorizontalScrollIndicator={false}
        data={movies}
        keyExtractor={(m) => String(m.id)}
        contentContainerStyle={{ paddingHorizontal: pad }}
        ItemSeparatorComponent={() => (
          <View style={{ width: wide ? 16 : 12 }} />
        )}
        renderItem={({ item }) => <MovieCard movie={item} width={rowCard} />}
        onScroll={(e) => setX(e.nativeEvent.contentOffset.x)}
        scrollEventThrottle={16}
        onLayout={(e) => setVisible(e.nativeEvent.layout.width)}
        onContentSizeChange={(w) => setTotal(w)}
      />
      {/* Arrows only on wide screens, phones just swipe */}
      {wide && x > 10 && (
        <Arrow
          side="left"
          top={arrowTop}
          onPress={() => scrollBy(-visible * 0.8)}
        />
      )}
      {wide && x + visible < total - 10 && (
        <Arrow
          side="right"
          top={arrowTop}
          onPress={() => scrollBy(visible * 0.8)}
        />
      )}
    </View>
  );
}

// Heading and row of posters. path is the TMDB address like "/movie/popular".
export default function MovieRow({ title, path, onSeeAll }) {
  return (
    <View style={styles.section}>
      <SectionHeader title={title} onSeeAll={onSeeAll} />
      <Rail path={path} />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 12,
    marginTop: 8,
  },
  heading: {
    color: "#EEF3F6",
    fontSize: 20,
    fontWeight: "700",
  },
  link: {
    color: "#1EA896",
    fontSize: 14,
    fontWeight: "600",
  },
  state: {
    height: 120,
    textAlignVertical: "center",
  },
  error: { color: "#8DA0AE" },

  arrow: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.7)",
    alignItems: "center",
    justifyContent: "center",
  },
});
