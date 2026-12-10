import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { colors } from './theme';


// One place that decides sizes for phone, tablet and desktop widths.
export function useLayout() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  const avail = width;
  const content = avail;
  const pad = avail >= 720 ? 24 : 16;
  const gap = avail >= 720 ? 16 : 12;
  const cols = avail < 480 ? 3 : avail < 720 ? 4 : avail < 960 ? 5 : avail < 1200 ? 6 : avail < 1500 ? 7 : 8;
  const gridCard = (content - pad * 2 - gap * (cols - 1)) / cols;
  const rowCard = wide ? 160 : width >= 600 ? 140 : 120;
  const genreCols = avail < 600 ? 2 : avail < 900 ? 3 : 4;
  return { width, avail, wide, content, pad, gap, cols, gridCard, rowCard, genreCols };
}

// Page background wrapper used by every screen.
export function Screen({ children }) {
  return <View style={{ flex: 1, backgroundColor: colors.bg }}>{children}</View>;
}
