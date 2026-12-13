import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MovieRow from "../components/MovieRow";
import { api, imageUrl } from "../api/tmdb";
import { useAsync } from "../hooks";
import { useWatchlist } from "../context/WatchlistContext";
import { Screen, useLayout } from "../layout";

const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      })
    : null;

const runtime = (m) => (m ? `${Math.floor(m / 60)}h ${m % 60}m` : null);

export default function DetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const { data: movie, loading, error } = useAsync(() => api.details(id), [id]);
  const { has, toggle } = useWatchlist();
  const { wide, pad } = useLayout();

  if (loading)
    return (
      <Screen>
        <ActivityIndicator color="#F28C28" style={{ marginTop: 40 }} />
      </Screen>
    );
  if (error)
    return (
      <Screen>
        <Text style={styles.muted}>Couldn’t load this movie.</Text>
      </Screen>
    );

  const saved = has(movie.id);
  const backdrop = imageUrl(movie.backdrop_path, "w780");
  const poster = imageUrl(movie.poster_path, "w342");
  const pw = wide ? 200 : 110;
  const ph = pw * 1.5;
  const facts = [
    formatDate(movie.release_date),
    runtime(movie.runtime),
    movie.vote_average
      ? `★ ${movie.vote_average.toFixed(1)} (${movie.vote_count.toLocaleString()} votes)`
      : null,
  ].filter(Boolean);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {backdrop ? (
          <Image
            source={{ uri: backdrop }}
            style={[styles.banner, wide && { height: 260 }]}
          />
        ) : (
          <View style={[styles.banner, wide && { height: 260 }]} />
        )}

        <View
          style={[
            styles.top,
            { paddingHorizontal: pad, marginTop: -ph * 0.35 },
          ]}
        >
          {poster ? (
            <Image
              source={{ uri: poster }}
              style={{ width: pw, height: ph, borderRadius: 8 }}
            />
          ) : (
            <View style={{ width: pw, height: ph, borderRadius: 8, backgroundColor: '#223240', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#8DA0AE' }}>No poster</Text>
            </View>
          )}
          <View
            style={{ flex: 1, justifyContent: "flex-end", paddingBottom: 4 }}
          >
            <Text style={[styles.title, wide && { fontSize: 36 }]}>
              {movie.title}
            </Text>
            {!!movie.tagline && (
              <Text style={styles.tagline}>{movie.tagline}</Text>
            )}
            <Text style={styles.muted}>{facts.join("   ")}</Text>
          </View>
        </View>

        <View style={[styles.genreList, { paddingHorizontal: pad }]}>
          {movie.genres.map((g) => (
            <Pressable
              key={g.id}
              style={styles.genreTag}
              onPress={() =>
                navigation.navigate("MovieList", {
                  title: g.name,
                  kind: "genre",
                  genreId: g.id,
                })
              }
            >
              <Text style={styles.tagText}>{g.name}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          onPress={() => toggle(movie)}
          style={[
            styles.button,
            { marginHorizontal: pad },
            wide && { alignSelf: "flex-start", paddingHorizontal: 28 },
            saved && styles.buttonSaved,
          ]}
          accessibilityRole="button"
        >
          <Ionicons
            name={saved ? "checkmark" : "bookmark-outline"}
            size={18}
            color={saved ? "#F28C28" : "#18232D"}
          />
          <Text style={[styles.buttonText, saved && { color: "#F28C28" }]}>
            {saved ? "In your watchlist" : "Add to watchlist"}
          </Text>
        </Pressable>

        <Text style={[styles.heading, { paddingHorizontal: pad }]}>
          Overview
        </Text>
        <Text
          style={[
            styles.overview,
            { paddingHorizontal: pad },
            wide && { maxWidth: 760 },
          ]}
        >
          {movie.overview || "No description available."}
        </Text>

        <View style={{ marginTop: 32 }}>
          <MovieRow
            title="More like this"
            fetcher={() => api.recommendations(id)}
            deps={[id]}
          />
        </View>
      </ScrollView>
        <Pressable
        onPress={() => navigation.goBack()}
        style={{
          position: "absolute",
          top: 12,
          left: 12,
          zIndex: 10,
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: "rgba(24, 35, 45, 0.8)",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name="arrow-back" size={22} color="#EEF3F6" />
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: { color: "#8DA0AE", fontSize: 13 },
  banner: {
    width: "100%",
    height: 150,
    backgroundColor: "#223240",
    opacity: 0.9,
  },
  top: { flexDirection: "row", gap: 16 },
  title: { color: "#EEF3F6", fontSize: 26, fontWeight: "700", marginBottom: 4 },
  tagline: { color: "#8DA0AE", fontStyle: "italic", marginBottom: 8 },
  genreList: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 18 },
  genreTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#2E4252",
  },
  tagText: { color: "#EEF3F6", fontSize: 13 },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 20,
    paddingVertical: 13,
    borderRadius: 10,
    backgroundColor: "#F28C28",
    borderWidth: 1,
    borderColor: "#F28C28",
  },
  buttonSaved: { backgroundColor: "transparent" },
  buttonText: { color: "#18232D", fontWeight: "700", fontSize: 15 },
  heading: { color: "#EEF3F6", fontSize: 20, fontWeight: "700", marginTop: 26 },
  overview: {
    color: "#EEF3F6",
    lineHeight: 23,
    marginTop: 8,
    opacity: 0.9,
    fontSize: 15,
  },
});
