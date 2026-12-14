
import { ScrollView, View, Text, Image, StyleSheet } from "react-native";

const stories = ["Tu barrio", "Dulce hogar", "Angy's", "Moda local", "Artesanías"];

const posts = [
  { name: "Dulce hogar", product: "Pastel artesanal", price: "$8.00", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600" },
  { name: "Moda local", product: "Nueva colección", price: "$15.00", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600" },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>VECI.</Text>
        <Text style={styles.icons}>♡  ♧  ☰</Text>
      </View>

      <Text style={styles.subtitle}>El comercio de tu barrio 💜</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {stories.map((story, i) => (
          <View style={styles.story} key={story}>
            <View style={styles.circle}>
              <Text style={styles.storyIcon}>✦</Text>
            </View>
            <Text style={styles.storyText}>{story}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.actions}>
        <Text style={styles.action}>📍 Mapa</Text>
        <Text style={styles.action}>🔎 Buscar</Text>
        <Text style={styles.action}>✨ VECI AI</Text>
      </View>

      <Text style={styles.section}>Descubre tu barrio</Text>

      {posts.map((post) => (
        <View style={styles.post} key={post.name}>
          <Text style={styles.username}>🟣 {post.name}</Text>
          <Image source={{ uri: post.image }} style={styles.photo} />
          <Text style={styles.likes}>♡  ♧  ↗</Text>
          <Text style={styles.product}>{post.product}</Text>
          <Text style={styles.price}>{post.price}</Text>
        </View>
      ))}

      <View style={styles.footer}>
        <Text>⌂       ◉       ＋       ✨       ♙</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6EBD8", padding: 15 },
  header: { flexDirection: "row", justifyContent: "space-between", marginTop: 35 },
  logo: { fontSize: 32, fontWeight: "900", color: "#7136B8" },
  icons: { fontSize: 25, color: "#7136B8" },
  subtitle: { marginVertical: 12, color: "#7136B8" },
  story: { alignItems: "center", marginRight: 15, marginVertical: 15 },
  circle: { width: 65, height: 65, borderRadius: 35, backgroundColor: "#B7E64A", borderWidth: 3, borderColor: "#7136B8", justifyContent: "center", alignItems: "center" },
  storyIcon: { fontSize: 28, color: "#7136B8" },
  storyText: { fontSize: 11, marginTop: 5 },
  actions: { flexDirection: "row", justifyContent: "space-between", marginVertical: 15 },
  action: { backgroundColor: "#7136B8", color: "white", padding: 10, borderRadius: 15, overflow: "hidden" },
  section: { fontSize: 22, fontWeight: "bold", color: "#7136B8", marginVertical: 15 },
  post: { backgroundColor: "white", borderRadius: 15, padding: 12, marginBottom: 20 },
  username: { fontWeight: "bold", marginBottom: 10 },
  photo: { width: "100%", height: 230, borderRadius: 12 },
  likes: { fontSize: 23, marginVertical: 8 },
  product: { fontWeight: "bold", fontSize: 17 },
  price: { color: "#7136B8", fontWeight: "bold", marginTop: 5 },
  footer: { padding: 20, alignItems: "center" },
});
