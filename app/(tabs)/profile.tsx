import { StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { LANGUAGE_OPTIONS } from "@/constants/translations";
import { useLanguage } from "@/context/LanguageContext";

const rows = [
  { icon: "person-outline", key: "personal" },
  { icon: "storefront-outline", key: "listings" },
  { icon: "receipt-outline", key: "orders" },
  { icon: "settings-outline", key: "settings" },
  { icon: "help-circle-outline", key: "help" }
] as const;

export default function ProfileScreen() {
  const { t, language, setLanguage } = useLanguage();
  return <View style={styles.page}>
    <Text style={styles.title}>{t("profile")}</Text>
    <View style={styles.account}><View style={styles.avatar}><Ionicons name="person" size={28} color={COLORS.primary}/></View><View><Text style={styles.name}>{t("welcome")}</Text><Text style={styles.muted}>{t("signIn")}</Text></View></View>
    <Text style={styles.languageTitle}>{t("language")}</Text>
    <View style={styles.languages}>{LANGUAGE_OPTIONS.map((item) => <Pressable key={item.code} onPress={() => setLanguage(item.code)} style={[styles.languageButton, language === item.code && styles.languageActive]}><Text style={[styles.languageText, language === item.code && styles.languageTextActive]}>{item.nativeLabel}</Text></Pressable>)}</View>
    <View style={styles.list}>{rows.map((row)=><View key={row.key} style={styles.row}><Ionicons name={row.icon} size={20} color={COLORS.muted}/><Text style={styles.rowText}>{t(row.key)}</Text><Ionicons name="chevron-forward" size={17} color={COLORS.muted}/></View>)}</View>
    <Text style={styles.version}>GALA Marketplace · Preview 0.2.0</Text>
  </View>;
}
const styles=StyleSheet.create({
  page:{flex:1,backgroundColor:COLORS.background,padding:SPACING.lg,paddingTop:28},
  title:{fontSize:30,fontWeight:"900",color:COLORS.text,marginBottom:22},
  account:{flexDirection:"row",alignItems:"center",gap:13,backgroundColor:COLORS.surface,padding:17,borderRadius:RADIUS.md,borderWidth:1,borderColor:COLORS.border},
  avatar:{width:54,height:54,borderRadius:27,backgroundColor:COLORS.primarySoft,alignItems:"center",justifyContent:"center"},
  name:{fontSize:15,fontWeight:"800",color:COLORS.text},muted:{fontSize:11,color:COLORS.muted,marginTop:4},
  languageTitle:{fontSize:14,fontWeight:"800",color:COLORS.text,marginTop:22,marginBottom:10},
  languages:{flexDirection:"row",flexWrap:"wrap",gap:8},
  languageButton:{paddingHorizontal:13,paddingVertical:9,borderRadius:20,backgroundColor:COLORS.surface,borderWidth:1,borderColor:COLORS.border},
  languageActive:{backgroundColor:COLORS.primary,borderColor:COLORS.primary},
  languageText:{fontSize:12,fontWeight:"700",color:COLORS.text},languageTextActive:{color:"#FFFFFF"},
  list:{backgroundColor:COLORS.surface,borderRadius:RADIUS.md,borderWidth:1,borderColor:COLORS.border,marginTop:18,paddingHorizontal:15},
  row:{height:56,flexDirection:"row",alignItems:"center",gap:12,borderBottomWidth:1,borderBottomColor:COLORS.border},
  rowText:{flex:1,color:COLORS.text,fontSize:13,fontWeight:"600"},
  version:{textAlign:"center",color:COLORS.muted,fontSize:10,marginTop:25}
});
