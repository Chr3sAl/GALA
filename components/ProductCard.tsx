import { StyleSheet, Text, View } from "react-native";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import type { Product } from "@/types/product";

type Props = { product: Product; compact?: boolean };

export function ProductCard({ product, compact = false }: Props) {
  return (
    <View style={[styles.card, compact && styles.compact]}>
      <View style={styles.image}>
        <Text style={styles.emoji}>{product.emoji}</Text>
        {product.featured ? <Text style={styles.featured}>FEATURED</Text> : null}
      </View>
      <View style={styles.details}>
        <Text numberOfLines={1} style={styles.name}>{product.title}</Text>
        <Text style={styles.price}>{product.price.toLocaleString("en-US")} TMT</Text>
        <Text style={styles.meta}>{product.city} · {product.condition}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: COLORS.surface, borderRadius: RADIUS.md, overflow: "hidden", borderWidth: 1, borderColor: COLORS.border },
  compact: { minWidth: 148 },
  image: { height: 132, backgroundColor: "#EEF2F8", alignItems: "center", justifyContent: "center" },
  emoji: { fontSize: 54 },
  featured: { position: "absolute", top: 9, left: 9, overflow: "hidden", backgroundColor: COLORS.primary, color: "#fff", fontSize: 9, fontWeight: "800", paddingHorizontal: 7, paddingVertical: 4, borderRadius: 6 },
  details: { padding: SPACING.md, gap: 5 },
  name: { color: COLORS.text, fontSize: 13, fontWeight: "700" },
  price: { color: COLORS.primary, fontSize: 15, fontWeight: "800" },
  meta: { color: COLORS.muted, fontSize: 11 }
});