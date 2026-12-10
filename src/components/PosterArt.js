import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, display } from '../theme';

const PALETTES = [
  ['#3B2F6B', '#F2B544'],
  ['#1F4E5F', '#F4EFE4'],
  ['#6B2F3B', '#F4D9A6'],
  ['#2F5B45', '#E8F0D0'],
  ['#5B3A1F', '#F2C98A'],
  ['#2B3A67', '#C9D6FF'],
  ['#6B3F6B', '#FFD6F0'],
  ['#3C3C4A', '#F2B544'],
];

export const paletteFor = (id) => PALETTES[Math.abs(Number(id) || 0) % PALETTES.length];

// Stand-in for a poster image: a colored card with the title set in type.
export default function PosterArt({ movie, width, height }) {
  const [bg, fg] = paletteFor(movie.id);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '';
  return (
    <View style={[styles.box, { width, height, backgroundColor: bg, padding: width * 0.09 }]}>
      <Text style={{ color: fg, opacity: 0.75, fontSize: Math.max(10, width * 0.09) }}>{year}</Text>
      <Text
        numberOfLines={5}
        style={{ color: fg, fontFamily: display, fontWeight: '700', fontSize: Math.max(13, width * 0.15), lineHeight: Math.max(16, width * 0.18) }}
      >
        {movie.title}
      </Text>
      <View style={{ height: 3, width: width * 0.3, backgroundColor: fg, opacity: 0.8 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 8, justifyContent: 'space-between', overflow: 'hidden', borderWidth: 1, borderColor: colors.line },
});
