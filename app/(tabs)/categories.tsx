import { ScrollView, StyleSheet, Text, View } from "react-native";
import { CATEGORIES } from "@/data/products";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { useLanguage } from "@/context/LanguageContext";

export default function CategoriesScreen() {
  const { t, language } = useLanguage();
  return <ScrollView style={styles.page} contentContainerStyle={styles.content}>
    <Text style={styles.kicker}>{t("discover")}</Text>
    <Text style={styles.title}>{t("categoriesTitle")}</Text>
    <Text style={styles.subtitle}>{t("categoriesSubtitle")}</Text>
    <View style={styles.grid}>{CATEGORIES.map((item) => <View key={item.id} style={styles.card}>
      <Text style={styles.emoji}>{item.emoji}</Text>
      <Text style={styles.label}>{item.labels[language]}</Text>
      <Text style={styles.arrow}>{language === "ru" ? "Открыть →" : language === "tr" ? "Keşfet →" : language === "tk" ? "Aç →" : "Explore →"}</Text>
    </View>)}</View>
  </ScrollView>;
}
const styles = StyleSheet.create({
  page:{flex:1,backgroundColor:COLORS.background},content:{padding:SPACING.lg,paddingTop:28},
  kicker:{fontSize:10,fontWeight:"800",letterSpacing:2,color:COLORS.primary},title:{fontSize:30,fontWeight:"900",color:COLORS.text,marginTop:6},
  subtitle:{fontSize:13,color:COLORS.muted,marginTop:6,marginBottom:22},
  grid:{flexDirection:"row",flexWrap:"wrap",gap:12},card:{width:"47%",flexGrow:1,backgroundColor:COLORS.surface,borderWidth:1,borderColor:COLORS.border,borderRadius:RADIUS.md,padding:18},
  emoji:{fontSize:34,marginBottom:14},label:{fontSize:14,fontWeight:"800",color:COLORS.text},arrow:{fontSize:11,color:COLORS.primary,fontWeight:"700",marginTop:9}
});
