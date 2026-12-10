import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants/theme";
import { useLanguage } from "@/context/LanguageContext";

const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
  index: "home-outline", travel: "airplane-outline", taxi: "car-outline",
  explore: "compass-outline", profile: "person-outline",
  categories: "grid-outline", favorites: "heart-outline", messages: "chatbubble-ellipses-outline"
};

export default function TabLayout() {
  const { t } = useLanguage();
  return <Tabs screenOptions={({ route }) => ({
    headerShown: false,
    tabBarActiveTintColor: COLORS.primary,
    tabBarInactiveTintColor: COLORS.tab,
    tabBarStyle: { height: 66, paddingTop: 8, paddingBottom: 8, borderTopColor: COLORS.border, backgroundColor: COLORS.surface },
    tabBarLabelStyle: { fontSize: 10, fontWeight: "600" },
    tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name] ?? "ellipse-outline"} size={size} color={color} />
  })}>
    <Tabs.Screen name="index" options={{ title: t("home") }} />
    <Tabs.Screen name="travel" options={{ title: t("travelTitle") }} />
    <Tabs.Screen name="taxi" options={{ title: t("taxiTitle") }} />
    <Tabs.Screen name="explore" options={{ title: t("exploreTitle") }} />
    <Tabs.Screen name="profile" options={{ title: t("profile") }} />
    <Tabs.Screen name="categories" options={{ href: null }} />
    <Tabs.Screen name="favorites" options={{ href: null }} />
    <Tabs.Screen name="messages" options={{ href: null }} />
  </Tabs>;
}