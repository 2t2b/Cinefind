import { View, useWindowDimensions } from 'react-native';

// One place that decides sizes for phone, tablet and desktop widths.
export function useLayout() {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  const pad = width >= 720 ? 24 : 16;
  const gap = width >= 720 ? 16 : 12;
  const cols = width < 480 ? 3 : width < 720 ? 4 : width < 960 ? 5 : width < 1200 ? 6 : width < 1500 ? 7 : 8;
  const gridCard = (width - pad * 2 - gap * (cols - 1)) / cols;
  const rowCard = wide ? 160 : width >= 600 ? 140 : 120;
  const genreCols = width < 600 ? 2 : width < 900 ? 3 : 4;
  return { width, wide, pad, gap, cols, gridCard, rowCard, genreCols };
}

// Page background wrapper used by every screen.
export function Screen({ children }) {
  return <View style={{ flex: 1, backgroundColor: '#18232D' }}>{children}</View>;
}
