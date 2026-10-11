import { Tabs } from "expo-router"

import { Dock } from "@/components/Dock"
import { useTheme } from "@/theme/ThemeProvider"

export default function TabsLayout() {
  const { colors } = useTheme()
  return (
    <Tabs
      tabBar={props => <Dock {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.surface.background } }}
    >
      <Tabs.Screen name="index" options={{ title: "Dashboard" }} />
      <Tabs.Screen name="dieta" options={{ title: "Dieta" }} />
      <Tabs.Screen name="treino" options={{ title: "Treino" }} />
      <Tabs.Screen name="hidratacao" options={{ title: "Hidratação" }} />
      <Tabs.Screen name="mais" options={{ title: "Mais" }} />
      <Tabs.Screen name="peso" options={{ href: null }} />
      <Tabs.Screen name="medidas" options={{ href: null }} />
      <Tabs.Screen name="preferencias" options={{ href: null }} />
      <Tabs.Screen name="assinatura" options={{ href: null }} />
      <Tabs.Screen name="configuracoes" options={{ href: null }} />
    </Tabs>
  )
}
