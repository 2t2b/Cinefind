import { Pressable, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { WatchlistProvider } from "../context/WatchlistContext";
import HomeScreen from "../screens/HomeScreen";
import SearchScreen from "../screens/SearchScreen";
import GenresScreen from "../screens/GenresScreen";
import WatchlistScreen from "../screens/WatchlistScreen";
import DetailsScreen from "../screens/DetailsScreen";
import MovieListScreen from "../screens/MovieListScreen";
import MenuScreen, { ProfileScreen } from "../screens/MenuScreen";

const Stack = createNativeStackNavigator();

// Burger button (top left): opens the side menu
function MenuButton() {
  const navigation = useNavigation();
  return (
    <Pressable
      onPress={() => navigation.navigate("Menu")}
      style={{ padding: 6, marginLeft: 7 }}
    >
      <Ionicons name="menu" size={26} color="#EEF3F6" />
    </Pressable>
  );
}

// Search button (top right): opens the search screen
function SearchButton() {
  const navigation = useNavigation();
  return (
    <Pressable
      onPress={() => navigation.navigate("Search")}
      style={{
        width: 40,
        height: 40,
        marginRight: 7,
        borderRadius: 20,
        backgroundColor: "#1EA896",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Ionicons name="search" size={18} color="#fff" />
    </Pressable>
  );
}

function BackButton() {
  const navigation = useNavigation();
  return (
    <Pressable onPress={() => navigation.goBack()} style={{ padding: 6 }}>
      <Ionicons name="arrow-back" size={24} color="#EEF3F6" />
    </Pressable>
  );
}

export default function Navigation() {
  return (
    <WatchlistProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: "#18232D" },
            headerTintColor: "#EEF3F6",
            headerShadowVisible: false,
            contentStyle: { backgroundColor: "#18232D" },
          }}
        >
          {/* Main screens: burger button on the left, search button on the right */}
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: "CineFind",
              headerBackVisible: false,
              headerLeft: () => <MenuButton />,
              headerRight: () => <SearchButton />,
            }}
          />
          <Stack.Screen
            name="Trending"
            component={MovieListScreen}
            initialParams={{ kind: "trending" }}
            options={{
              title: "Trending Movies",
              headerBackVisible: false,
              headerLeft: () => <MenuButton />,
              headerRight: () => <SearchButton />,
            }}
          />
          <Stack.Screen
            name="TopRated"
            component={MovieListScreen}
            initialParams={{ kind: "topRated" }}
            options={{
              title: "Top Rated",
              headerBackVisible: false,
              headerLeft: () => <MenuButton />,
              headerRight: () => <SearchButton />,
            }}
          />
          <Stack.Screen
            name="Popular"
            component={MovieListScreen}
            initialParams={{ kind: "popular" }}
            options={{
              title: "Popular",
              headerBackVisible: false,
              headerLeft: () => <MenuButton />,
              headerRight: () => <SearchButton />,
            }}
          />
          <Stack.Screen
            name="Watchlist"
            component={WatchlistScreen}
            options={{
              title: "My Watchlist",
              headerBackVisible: false,
              headerLeft: () => <MenuButton />,
              headerRight: () => <SearchButton />,
            }}
          />
          <Stack.Screen
            name="Genres"
            component={GenresScreen}
            options={{
              title: "Browse Genres",
              headerBackVisible: false,
              headerLeft: () => <MenuButton />,
              headerRight: () => <SearchButton />,
            }}
          />
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              title: "My Profile",
              headerBackVisible: false,
              headerLeft: () => <MenuButton />,
              headerRight: () => <SearchButton />,
            }}
          />

          {/* Other screens: normal back arrow */}
          <Stack.Screen
            name="Search"
            component={SearchScreen}
            options={{ title: "Search" }}
          />
          <Stack.Screen
            name="Details"
            component={DetailsScreen}
            options={{
              title: "CineFind",
              headerBackVisible: false,
              headerLeft: () => <MenuButton />,
              headerRight: () => <SearchButton />,
            }}
          />
          <Stack.Screen
            name="MovieList"
            component={MovieListScreen}
            options={({ route }) => ({ title: route.params.title })}
          />

          {/* Side menu: slides in over the current screen */}
          <Stack.Screen
            name="Menu"
            component={MenuScreen}
            options={{
              headerShown: false,
              presentation: "transparentModal",
              animation: "slide_from_left",
              contentStyle: { backgroundColor: "transparent" },
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </WatchlistProvider>
  );
}
