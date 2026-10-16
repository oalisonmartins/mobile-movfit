import { Tabs } from "expo-router"

import { Dock } from "@/components/Dock"
import { useTheme } from "@/contexts/theme"

export default function TabsLayout() {
  const { colors } = useTheme()

  return (
    <Tabs
      tabBar={props => <Dock {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.surface.background } }}
    >
      <Tabs.Screen name="index" options={{ title: "Dashboard" }} />
      <Tabs.Screen name="diet" options={{ title: "Dieta" }} />
      <Tabs.Screen name="workout" options={{ title: "Treino" }} />
      <Tabs.Screen name="hydration" options={{ title: "Hidratação" }} />
      <Tabs.Screen name="more" options={{ title: "Mais" }} />
      <Tabs.Screen name="weight" options={{ href: null }} />
      <Tabs.Screen name="body-measurements" options={{ href: null }} />
      <Tabs.Screen name="preferences" options={{ href: null }} />
      <Tabs.Screen name="subscription" options={{ href: null }} />
      <Tabs.Screen name="settings" options={{ href: null }} />
    </Tabs>
  )
}
