import { Platform } from 'react-native';

// Palette taken from the two reference designs: deep slate-blue surfaces,
// orange rating badges, teal search button, coral call-to-action.
export const colors = {
  bg: '#18232D',
  sidebar: '#131D26',
  surface: '#223240',
  line: '#2E4252',
  text: '#EEF3F6',
  muted: '#8DA0AE',
  accent: '#F28C28', // rating badges, stars
  teal: '#1EA896', // search button, active drawer marker
  coral: '#E8475F', // primary hero button
};

export const display = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif-medium',
  default: 'system-ui',
});
