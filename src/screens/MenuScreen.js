import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useWatchlist } from "../context/WatchlistContext";
import { Screen } from "../layout";

// A made-up user, shown as if already logged in. There is no real login.
const user = { name: "Rey", email: "reymurro10@gmail.com" };
const initials = user.name
  .split(" ")
  .map((w) => w[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

// Round badge with the user's initials.
function Avatar({ size }) {
  return (
    <View
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Text style={{ color: "#fff", fontWeight: "700", fontSize: size * 0.38 }}>
        {initials}
      </Text>
    </View>
  );
}

const MAIN = [
  { name: "Home", label: "Home", icon: "home-outline" },
  { name: "Trending", label: "Trending Movies", icon: "flame-outline" },
  { name: "TopRated", label: "Top Rated", icon: "star-outline" },
  { name: "Popular", label: "Popular", icon: "trending-up-outline" },
  {
    name: "Watchlist",
    label: "My Watchlist",
    icon: "bookmark-outline",
    count: true,
  },
];
const MORE = [
  { name: "Genres", label: "Browse Genres", icon: "albums-outline" },
  { name: "Search", label: "Search", icon: "search-outline" },
];

// The side menu is a normal screen shown as a transparent modal that slides in from the left.
export default function MenuScreen({ navigation }) {
  const { items } = useWatchlist();

  // The screen under the menu is the "active" one.
  const { routes, index } = navigation.getState();
  const active = routes[index - 1]?.name;

  const go = (name) =>
    name === active ? navigation.goBack() : navigation.replace(name);

  const renderItem = (it) => {
    const on = it.name === active;
    return (
      <Pressable
        key={it.name}
        onPress={() => go(it.name)}
        style={[styles.item, on && styles.itemOn]}
      >
        <Ionicons name={it.icon} size={20} color={on ? "#EEF3F6" : "#8DA0AE"} />
        <Text style={[styles.label, on && { color: "#EEF3F6" }]}>
          {it.label}
        </Text>
        {it.count && <Text style={styles.count}>{items.length}</Text>}
      </Pressable>
    );
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.sidePanel}>
        <ScrollView>
          {/* Profile card*/}
          <Pressable
            style={styles.profile}
            onPress={() => go("Profile")}
            accessibilityRole="button"
          >
            <Avatar size={48} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name} numberOfLines={1}>
                {user.name}
              </Text>
              <Text style={styles.email} numberOfLines={1}>
                {user.email}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#8DA0AE" />
          </Pressable>
          {MAIN.map(renderItem)}
          <View style={styles.divider} />
          {MORE.map(renderItem)}
        </ScrollView>
      </View>
      {/* Tapping dark area closes the menu */}
      <Pressable style={{ flex: 1 }} onPress={() => navigation.goBack()} />
    </View>
  );
}

export function ProfileScreen({ navigation }) {
  const { items } = useWatchlist();
  return (
    <Screen>
      <View style={styles.page}>
        <Avatar size={96} />
        <Text style={styles.pageName}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{items.length}</Text>
          <Text style={styles.email}>Movies in your watchlist</Text>
        </View>
        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate("Watchlist")}
        >
          <Text style={styles.buttonText}>Open my watchlist</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrapper : { flex: 1, flexDirection: "row", backgroundColor: "rgba(0,0,0,0.55)" },
  sidePanel: { width: 250, backgroundColor: "#131D26" },
  profile: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#2E4252",
    marginBottom: 12,
  },
  name: { color: "#EEF3F6", fontSize: 15, fontWeight: "700" },
  email: { color: "#8DA0AE", fontSize: 13, marginTop: 2 },
  avatar: {
    backgroundColor: "#1EA896",
    alignItems: "center",
    justifyContent: "center",
  },
  page: { alignItems: "center", paddingTop: 48, paddingHorizontal: 24 },
  pageName: {
    color: "#EEF3F6",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 16,
  },
  stat: {
    alignItems: "center",
    backgroundColor: "#223240",
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 32,
    marginTop: 32,
  },
  statNumber: { color: "#EEF3F6", fontSize: 32, fontWeight: "700" },
  button: {
    backgroundColor: "#E8475F",
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 24,
  },
  buttonText: { 
    color: "#fff", 
    fontWeight: "700", 
    fontSize: 15 
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  itemOn: {
    backgroundColor: "#223240",
  },
  label: { 
    flex: 1, 
    color: "#8DA0AE", 
    fontSize: 15 
  },
  count: { 
    color: "#8DA0AE", 
    fontSize: 13 
  },
  divider: { 
    height: 1, 
    backgroundColor: "#2E4252", 
    marginVertical: 12 
  },
});
