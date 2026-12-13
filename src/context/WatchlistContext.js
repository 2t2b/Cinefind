import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'cinefind:watchlist';
const WatchlistContext = createContext(null);

export function WatchlistProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 1. Load saved movies when the app starts
  useEffect(() => {
    async function loadWatchlist() {
      try {
        const savedData = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedData) {
          const parsedMovies = JSON.parse(savedData);
          setItems(parsedMovies.filter((movie) => movie.title !== 'Small Hours'));
        }
      } catch (error) {
        console.log('Failed to load watchlist', error);
      } finally {
        setIsLoaded(true);
      }
    }

    loadWatchlist();
  }, []);

  // 2. Save changes whenever items update
  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch(() => {});
    }
  }, [items, isLoaded]);

  // 3. Check if a movie is already saved
  function has(movieId) {
    return items.some((movie) => movie.id === movieId);
  }

  // 4. Add or remove a movie from the watchlist
  function toggle(movie) {
    const alreadySaved = items.some((item) => item.id === movie.id);

    if (alreadySaved) {
      // Remove it
      setItems(items.filter((item) => item.id !== movie.id));
    } else {
      // Add it to the top of the list
      const newMovie = {
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        vote_average: movie.vote_average,
        release_date: movie.release_date,
        genre_ids: movie.genre_ids ?? (movie.genres || []).map((g) => g.id),
      };
      setItems([newMovie, ...items]);
    }
  }

  return (
    <WatchlistContext.Provider value={{ items, has, toggle }}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  return useContext(WatchlistContext);
}
