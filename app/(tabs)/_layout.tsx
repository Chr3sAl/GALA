import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants/theme";
import { useLanguage } from "@/context/LanguageContext";

const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
  index: "home-outline", categories: "grid-outline", favorites: "heart-outline",
  messages: "chatbubble-ellipses-outline", profile: "person-outline"
};

export default function TabLayout() {
  const { t } = useLanguage();
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false, tabBarActiveTintColor: COLORS.primary, tabBarInactiveTintColor: COLORS.tab,
      tabBarStyle: { height: 66, paddingTop: 8, paddingBottom: 8, borderTopColor: COLORS.border, backgroundColor: COLORS.surface },
      tabBarLabelStyle: { fontSize: 10, fontWeight: "600" },
      tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name] ?? "ellipse-outline"} size={size} color={color} />
    })}>
      <Tabs.Screen name="index" options={{ title: t("home") }} />
      <Tabs.Screen name="categories" options={{ title: t("categories") }} />
      <Tabs.Screen name="favorites" options={{ title: t("saved") }} />
      <Tabs.Screen name="messages" options={{ title: t("inbox") }} />
      <Tabs.Screen name="profile" options={{ title: t("profile") }} />
    </Tabs>
  );
}
