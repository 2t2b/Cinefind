import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { api } from "../api/tmdb";
import { useAsync } from "../hooks";

export default function GenresScreen({ navigation }) {
  const { data, loading, error } = useAsync(api.genres, []);

  // Replaces the missing useLayout() hook
  const { width } = useWindowDimensions();
  const genreCols = width >= 768 ? 3 : 2;
  const pad = 16;
  const gap = 12;

  if (loading)
    return (
      <View style={{ flex: 1 }}>
        <ActivityIndicator color="#F28C28" style={{ marginTop: 40 }} />
      </View>
    );
  if (error)
    return (
      <View style={{ flex: 1 }}>
        <Text style={styles.cantLoad}>Couldn’t load genres.</Text>
      </View>
    );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        key={genreCols}
        data={data?.genres || []}
        numColumns={genreCols}
        keyExtractor={(g) => String(g.id)}
        contentContainerStyle={{ padding: pad }}
        columnWrapperStyle={{ gap, marginBottom: gap }}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.tile,
              {
                borderLeftWidth: 4,
                borderLeftColor: "#F28C28",
              },
              pressed && { opacity: 0.7 },
            ]}
            onPress={() =>
              navigation.navigate("MovieList", {
                title: item.name,
                kind: "genre",
                genreId: item.id,
              })
            }
          >
            <Text style={styles.name}>{item.name}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cantLoad: { color: "#8DA0AE", textAlign: "center", marginTop: 40 },
  tile: {
    flex: 1,
    height: 80,
    justifyContent: "center",
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: "#223240",
    borderLeftWidth: 4,
  },
  name: { color: "#EEF3F6", fontSize: 18, fontWeight: "600" },
});
