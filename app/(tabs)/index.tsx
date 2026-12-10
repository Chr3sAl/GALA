import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => PRODUCTS.filter((p) => p.title.toLowerCase().includes(search.toLowerCase())), [search]);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.topline}>
        <View><Text style={styles.eyebrow}>YOUR MARKETPLACE</Text><Text style={styles.logo}>GALA<Text style={styles.dot}>.</Text></Text></View>
        <View style={styles.location}><Ionicons name="location-outline" size={15} color={COLORS.primary} /><Text style={styles.locationText}>Ashgabat</Text></View>
      </View>
      <Text style={styles.heading}>Find something{ "\n" }you’ll love.</Text>
      <Text style={styles.subheading}>Discover products, services and great local finds.</Text>
      <View style={styles.search}>
        <Ionicons name="search" size={19} color={COLORS.muted} />
        <TextInput value={search} onChangeText={setSearch} placeholder="What are you looking for?" placeholderTextColor={COLORS.muted} style={styles.searchInput} />
      </View>
      <View style={styles.banner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.bannerTag}>GALA MARKETPLACE</Text>
          <Text style={styles.bannerTitle}>Your city.{ "\n" }Your discoveries.</Text>
          <Text style={styles.bannerText}>A new way to buy and sell locally.</Text>
        </View>
        <Text style={styles.bannerArt}>🛍️</Text>
      </View>
      <View style={styles.sectionHead}><Text style={styles.sectionTitle}>Explore categories</Text><Text style={styles.seeAll}>See all</Text></View>
      <View style={styles.categoryGrid}>
        {CATEGORIES.slice(0, 4).map((item) => <View key={item.id} style={styles.category}><Text style={styles.categoryEmoji}>{item.emoji}</Text><Text style={styles.categoryText}>{item.label}</Text></View>)}
      </View>
      <View style={styles.sectionHead}><Text style={styles.sectionTitle}>Popular near you</Text><Text style={styles.seeAll}>View all</Text></View>
      <View style={styles.products}>
        {filtered.map((product) => <View key={product.id} style={styles.product}><ProductCard product={product} /></View>)}
      </View>
      {filtered.length === 0 ? <Text style={styles.empty}>No demo products match that search.</Text> : null}
      <Text style={styles.footer}>GALA · Made for local discovery</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, paddingTop: 22, paddingBottom: 30 },
  topline: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  eyebrow: { color: COLORS.muted, fontSize: 9, fontWeight: "800", letterSpacing: 2 },
  logo: { color: COLORS.text, fontSize: 27, fontWeight: "900", letterSpacing: 1 },
  dot: { color: COLORS.primary },
  location: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: COLORS.primarySoft, paddingHorizontal: 11, paddingVertical: 8, borderRadius: RADIUS.pill },
  locationText: { color: COLORS.primary, fontWeight: "700", fontSize: 12 },
  heading: { color: COLORS.text, fontSize: 31, lineHeight: 36, fontWeight: "900", marginTop: 26 },
  subheading: { color: COLORS.muted, fontSize: 13, marginTop: 7, marginBottom: 17 },
  search: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.surface, borderColor: COLORS.border, borderWidth: 1, borderRadius: RADIUS.md, paddingHorizontal: 14, height: 50, gap: 10 },
  searchInput: { flex: 1, color: COLORS.text, fontSize: 13 },
  banner: { marginTop: 20, backgroundColor: "#172D55", borderRadius: RADIUS.lg, padding: 19, flexDirection: "row", alignItems: "center", overflow: "hidden" },
  bannerTag: { color: "#B8CBF7", fontSize: 9, fontWeight: "800", letterSpacing: 1.5 },
  bannerTitle: { color: "#fff", fontSize: 23, lineHeight: 27, fontWeight: "900", marginTop: 8 },
  bannerText: { color: "#D0D9EA", fontSize: 10, marginTop: 8 },
  bannerArt: { fontSize: 64, marginLeft: 4 },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 25, marginBottom: 13 },
  sectionTitle: { color: COLORS.text, fontSize: 17, fontWeight: "800" },
  seeAll: { color: COLORS.primary, fontSize: 11, fontWeight: "700" },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 9 },
  category: { width: "23%", flexGrow: 1, alignItems: "center", backgroundColor: COLORS.surface, borderRadius: RADIUS.md, paddingVertical: 14, borderWidth: 1, borderColor: COLORS.border },
  categoryEmoji: { fontSize: 25, marginBottom: 7 },
  categoryText: { color: COLORS.text, fontSize: 10, fontWeight: "700", textAlign: "center" },
  products: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  product: { width: "48%", flexGrow: 1, minWidth: 145 },
  empty: { color: COLORS.muted, textAlign: "center", padding: 25 },
  footer: { color: COLORS.muted, textAlign: "center", fontSize: 10, marginTop: 28 }
});