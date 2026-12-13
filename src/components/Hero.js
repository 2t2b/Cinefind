import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { imageUrl } from "../api/tmdb";
import { genreLine } from "../genres";
import { useLayout } from "../layout";

const FADE_STEPS = 7;

function Stars({ rating }) {
  const out = rating / 2; // 10-point rating -> 5 stars
  const full = Math.floor(out);
  const half = out - full >= 0.5;
  return (
    <View
      style={{ flexDirection: "row", gap: 2 }}
      accessibilityLabel={`Rated ${rating.toFixed(1)} out of 10`}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <Ionicons
          key={i}
          name={
            i < full
              ? "star"
              : i === full && half
                ? "star-half"
                : "star-outline"
          }
          size={14}
          color="#F28C28"
        />
      ))}
    </View>
  );
}

// Full-width featured movie: backdrop, rating, genres, overview and two actions.
export default function Hero({ movie, saved, onOpen, onToggle }) {
  const { wide, pad } = useLayout();
  const backdrop = imageUrl(movie.backdrop_path, "w780");
  const poster = imageUrl(movie.poster_path, "w342");
  const height = wide ? 360 : 300;
  const pw = 190;
  const year = movie.release_date?.slice(0, 4);

  return (
    <View style={[styles.hero, { height, marginHorizontal: pad }]}>
      {backdrop ? (
        <Image source={{ uri: backdrop }} style={StyleSheet.absoluteFill} />
      ) : (
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: paletteFor(movie.id)[0] },
          ]}
        />
      )}
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: "#18232D", opacity: 0.45 },
        ]}
      />
      {/* Stacked strips fake a bottom-to-top fade without a gradient dependency. */}
      <View style={styles.fade} pointerEvents="none">
        {Array.from({ length: FADE_STEPS }, (_, i) => (
          <View
            key={i}
            style={{
              height: 14,
              backgroundColor: "#18232D",
              opacity: (i + 1) / (FADE_STEPS + 1),
            }}
          />
        ))}
      </View>

      <View style={[styles.content, { padding: wide ? 32 : 20 }]}>
        <View style={{ flex: 1, justifyContent: "flex-end" }}>
          <Text
            numberOfLines={2}
            style={[styles.title, wide && { fontSize: 38 }]}
          >
            {movie.title}
          </Text>
          <View style={styles.ratingRow}>
            {!!movie.vote_average && <Stars rating={movie.vote_average} />}
            {!!year && <Text style={styles.meta}>{year}</Text>}
          </View>
          {!!genreLine(movie.genre_ids, 3) && (
            <Text style={styles.meta}>
              Genre: {genreLine(movie.genre_ids, 3)}
            </Text>
          )}
          <Text numberOfLines={3} style={styles.overview}>
            {movie.overview}
          </Text>
          <View style={styles.actions}>
            <Pressable
              onPress={onOpen}
              style={[styles.btn, styles.primary]}
              accessibilityRole="button"
            >
              <Ionicons name="play" size={16} color="#fff" />
              <Text style={styles.btnText}>View details</Text>
            </Pressable>
            <Pressable
              onPress={onToggle}
              style={[styles.btn, styles.secondary]}
              accessibilityRole="button"
              accessibilityState={{ selected: saved }}
            >
              <Ionicons
                name={saved ? "checkmark" : "add"}
                size={18}
                color="#E8475F"
              />
              <Text style={[styles.btnText, { color: "#E8475F" }]}>
                {saved ? "In watchlist" : "Watchlist"}
              </Text>
            </Pressable>
          </View>
        </View>
        {wide && (
          <View style={{ justifyContent: "center", marginLeft: 24 }}>
            {poster ? (
              <Image
                source={{ uri: poster }}
                style={{ width: pw, height: pw * 1.5, borderRadius: 8 }}
              />
            ) : (
              <PosterArt movie={movie} width={pw} height={pw * 1.5} />
            )}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 24,
    backgroundColor: "#223240",
  },
  fade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },

  content: { 
    ...StyleSheet.absoluteFillObject, 
    flexDirection: "row" 
  },

  title: {
     color: "#EEF3F6", 
     fontSize: 28, 
     fontWeight: "800", 
     marginBottom: 8 
    },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 6,
  },

  meta: { 
    color: "#8DA0AE", 
    fontSize: 13, 
    marginBottom: 2 
  },

  overview: {
    color: "#EEF3F6",
    opacity: 0.9,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
    maxWidth: 560,
  },

  actions: { 
    flexDirection: "row", 
    gap: 12, 
    marginTop: 16 
  },

  btn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 6,
    borderWidth: 1.5,
  },

  primary: { 
    backgroundColor: "#E8475F", 
    borderColor: "#E8475F" 
  },

  secondary: { 
    borderColor: "#E8475F" 
  },

  btnText: { 
    color: "#fff", 
    fontWeight: "700", 
    fontSize: 14 
  },
});
