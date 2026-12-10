import { useMemo, useState } from "react";
import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";
import { useLanguage } from "@/context/LanguageContext";

const services = [
  { href: "/travel" as const, icon: "airplane-outline" as const, key: "travelTitle" as const, color: "#EAF0FF" },
  { href: "/taxi" as const, icon: "car-outline" as const, key: "taxiTitle" as const, color: "#FFF3DF" },
  { href: "/explore" as const, icon: "storefront-outline" as const, key: "marketplace" as const, color: "#E8F6EF" },
  { href: "/explore" as const, icon: "pricetag-outline" as const, key: "classifieds" as const, color: "#F4EAFE" },
  { href: "/explore" as const, icon: "business-outline" as const, key: "businessDirectory" as const, color: "#E8F3F7" },
  { href: "/explore" as const, icon: "construct-outline" as const, key: "localServices" as const, color: "#FCECEF" },
  { href: "/explore" as const, icon: "megaphone-outline" as const, key: "advertising" as const, color: "#FFF0E5" }
];

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const { t } = useLanguage();
  const filtered = useMemo(() => PRODUCTS.filter((p) => p.title.toLowerCase().includes(search.toLowerCase())), [search]);

  return <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.topline}>
      <View><Text style={styles.eyebrow}>{t("homeEyebrow")}</Text><Text style={styles.logo}>GALA<Text style={styles.dot}>.</Text></Text></View>
      <View style={styles.location}><Ionicons name="location-outline" size={15} color={COLORS.primary}/><Text style={styles.locationText}>Ashgabat</Text></View>
    </View>
    <Text style={styles.heading}>{t("homeHeadline")}</Text>
    <Text style={styles.subheading}>{t("homeSubtitle")}</Text>
    <View style={styles.search}><Ionicons name="search" size={19} color={COLORS.muted}/><TextInput value={search} onChangeText={setSearch} placeholder={t("search")} placeholderTextColor={COLORS.muted} style={styles.searchInput}/></View>
    <View style={styles.banner}>
      <View style={{flex:1}}><Text style={styles.bannerTag}>{t("welcomeTag")}</Text><Text style={styles.bannerTitle}>{t("homeBannerTitle")}</Text><Text style={styles.bannerText}>{t("homeBannerText")}</Text></View>
      <Text style={styles.bannerArt}>🌐</Text>
    </View>
    <View style={styles.sectionHead}><Text style={styles.sectionTitle}>{t("exploreServices")}</Text><Text style={styles.seeAll}>{t("servicesCount")}</Text></View>
    <View style={styles.serviceGrid}>
      {services.map((item) => <Link key={item.key} href={item.href} asChild><Pressable style={styles.serviceCard}>
        <View style={[styles.serviceIcon,{backgroundColor:item.color}]}><Ionicons name={item.icon} size={24} color={COLORS.primary}/></View>
        <Text style={styles.serviceName}>{t(item.key)}</Text>
      </Pressable></Link>)}
    </View>
    <View style={styles.sectionHead}><Text style={styles.sectionTitle}>{t("popular")}</Text><Text style={styles.seeAll}>{t("demoLabel")}</Text></View>
    <View style={styles.products}>{filtered.map((product)=><View key={product.id} style={styles.product}><ProductCard product={product}/></View>)}</View>
    {filtered.length===0 ? <Text style={styles.empty}>{t("noResults")}</Text> : null}
    <Text style={styles.footer}>GALA preview · Sample catalogue only · Turkmenistan</Text>
  </ScrollView>;
}
const styles=StyleSheet.create({
  page:{flex:1,backgroundColor:COLORS.background},content:{padding:SPACING.lg,paddingTop:22,paddingBottom:32},
  topline:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
  eyebrow:{color:COLORS.muted,fontSize:9,fontWeight:"800",letterSpacing:1.5},
  logo:{color:COLORS.text,fontSize:28,fontWeight:"900",letterSpacing:1},dot:{color:COLORS.primary},
  location:{flexDirection:"row",alignItems:"center",gap:4,backgroundColor:COLORS.primarySoft,paddingHorizontal:11,paddingVertical:8,borderRadius:RADIUS.pill},
  locationText:{color:COLORS.primary,fontWeight:"700",fontSize:12},
  heading:{color:COLORS.text,fontSize:29,lineHeight:36,fontWeight:"900",marginTop:25},
  subheading:{color:COLORS.muted,fontSize:13,lineHeight:19,marginTop:6,marginBottom:17},
  search:{flexDirection:"row",alignItems:"center",backgroundColor:COLORS.surface,borderColor:COLORS.border,borderWidth:1,borderRadius:RADIUS.md,paddingHorizontal:14,height:50,gap:10},
  searchInput:{flex:1,color:COLORS.text,fontSize:13},
  banner:{marginTop:18,backgroundColor:"#172D55",borderRadius:RADIUS.lg,padding:19,flexDirection:"row",alignItems:"center",overflow:"hidden"},
  bannerTag:{color:"#B8CBF7",fontSize:9,fontWeight:"800",letterSpacing:1.5},
  bannerTitle:{color:"#fff",fontSize:23,lineHeight:27,fontWeight:"900",marginTop:8},
  bannerText:{color:"#D0D9EA",fontSize:10,marginTop:8},bannerArt:{fontSize:54,marginLeft:4},
  sectionHead:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:24,marginBottom:13},
  sectionTitle:{color:COLORS.text,fontSize:17,fontWeight:"800"},seeAll:{color:COLORS.primary,fontSize:10,fontWeight:"800"},
  serviceGrid:{flexDirection:"row",flexWrap:"wrap",gap:10},
  serviceCard:{width:"31%",flexGrow:1,minHeight:106,alignItems:"center",justifyContent:"center",gap:8,backgroundColor:COLORS.surface,borderRadius:RADIUS.md,borderWidth:1,borderColor:COLORS.border,padding:10},
  serviceIcon:{width:46,height:46,borderRadius:15,alignItems:"center",justifyContent:"center"},
  serviceName:{color:COLORS.text,fontSize:10,fontWeight:"800",textAlign:"center"},
  products:{flexDirection:"row",flexWrap:"wrap",gap:12},product:{width:"48%",flexGrow:1,minWidth:145},
  empty:{color:COLORS.muted,textAlign:"center",padding:25},
  footer:{color:COLORS.muted,textAlign:"center",fontSize:10,marginTop:28}
});