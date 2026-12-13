import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { imageUrl } from '../api/tmdb';
import { genreLine } from '../genres';

// Poster with an orange rating badge overlapping its bottom-right corner,
// title and genres underneath.
export default function MovieCard({ movie, width = 120 }) {
  const navigation = useNavigation();
  const uri = imageUrl(movie.poster_path);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  const height = width * 1.5;
  const badge = Math.max(26, Math.round(width * 0.24));
  const sub = genreLine(movie.genre_ids) || year;

  return (
    <Pressable
      onPress={() => navigation.push('Details', { id: movie.id })}
      style={({ pressed }) => [{ width }, pressed && { opacity: 0.75 }]}
      accessibilityRole="button"
      accessibilityLabel={`${movie.title}${rating ? `, rated ${rating}` : ''}`}
    >
      <View style={{ marginBottom: badge / 3 }}>
        {uri ? (
          <Image source={{ uri }} style={[styles.poster, { width, height }]} />
        ) : (
          <View style={[styles.poster, styles.noPoster, { width, height }]}>
            <Text style={styles.noPosterText}>No poster</Text>
          </View>
        )}
        {rating && (
          <View
            style={[
              styles.badge,
              { width: badge, height: badge, borderRadius: badge / 2, bottom: -badge / 3 },
            ]}
          >
            <Text style={[styles.badgeText, { fontSize: Math.max(11, badge * 0.4) }]}>{rating}</Text>
          </View>
        )}
      </View>
      <View style={{ paddingRight: badge * 0.8 }}>
        <Text numberOfLines={1} style={styles.title}>
          {movie.title}
        </Text>
        <Text numberOfLines={1} style={styles.meta}>
          {sub}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  poster: { 
    borderRadius: 6,
    backgroundColor: '#223240' 
  },
  badge: {
    position: 'absolute',
    right: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F28C28',
    borderWidth: 2,
    borderColor: '#18232D',
  },
  badgeText: { color: '#1A1208', fontWeight: '800' },
  title: { color: '#EEF3F6', fontSize: 13, fontWeight: '600', marginTop: 8 },
  meta: { color: '#8DA0AE', fontSize: 12, marginTop: 2 },
});
