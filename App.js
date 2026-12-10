import React from 'react';
import { Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { WatchlistProvider } from './src/context/WatchlistContext';
import HomeScreen from './src/screens/HomeScreen';
import SearchScreen from './src/screens/SearchScreen';
import GenresScreen from './src/screens/GenresScreen';
import WatchlistScreen from './src/screens/WatchlistScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import MovieListScreen from './src/screens/MovieListScreen';
import MenuScreen from './src/screens/MenuScreen';
import { colors } from './src/theme';

// Web only: dark, thin scrollbar that matches the app colors.
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    * { scrollbar-width: thin; scrollbar-color: ${colors.line} ${colors.bg}; }
    *::-webkit-scrollbar { width: 10px; height: 10px; }
    *::-webkit-scrollbar-track { background: ${colors.bg}; }
    *::-webkit-scrollbar-thumb { background: ${colors.line}; border-radius: 6px; }
  `;
  document.head.appendChild(style);
}

const Stack = createNativeStackNavigator();

const theme = { ...DarkTheme, colors: { ...DarkTheme.colors, background: colors.bg, card: colors.bg, text: colors.text } };

// Header for the main screens: burger button on the left, search button on the right.
const mainScreen = (title) => ({ navigation }) => ({
  title,
  headerBackVisible: false,
  headerLeft: () => (
    <Pressable onPress={() => navigation.navigate('Menu')} style={{ padding: 6 }}>
      <Ionicons name="menu" size={26} color={colors.text} />
    </Pressable>
  ),
  headerRight: () => (
    <Pressable
      onPress={() => navigation.navigate('Search')}
      style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' }}
    >
      <Ionicons name="search" size={18} color="#fff" />
    </Pressable>
  ),
});

export default function App() {
  return (
    <WatchlistProvider>
      <NavigationContainer theme={theme}>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.bg },
            headerShadowVisible: false,
            headerTintColor: colors.text,
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} options={mainScreen('CineFind')} />
          <Stack.Screen name="Trending" component={MovieListScreen} initialParams={{ kind: 'trending' }} options={mainScreen('Trending Movies')} />
          <Stack.Screen name="TopRated" component={MovieListScreen} initialParams={{ kind: 'topRated' }} options={mainScreen('Top Rated')} />
          <Stack.Screen name="Popular" component={MovieListScreen} initialParams={{ kind: 'popular' }} options={mainScreen('Popular')} />
          <Stack.Screen name="Collection" component={WatchlistScreen} options={mainScreen('My Collection')} />
          <Stack.Screen name="Genres" component={GenresScreen} options={mainScreen('Browse Genres')} />
          <Stack.Screen name="Search" component={SearchScreen} options={{ title: 'Search' }} />
          <Stack.Screen name="Details" component={DetailsScreen} options={{ title: '' }} />
          <Stack.Screen name="MovieList" component={MovieListScreen} options={({ route }) => ({ title: route.params.title })} />
          <Stack.Screen
            name="Menu"
            component={MenuScreen}
            options={{ headerShown: false, presentation: 'transparentModal', animation: 'slide_from_left' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </WatchlistProvider>
  );
}
