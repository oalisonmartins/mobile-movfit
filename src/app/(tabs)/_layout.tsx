import { Tabs } from "expo-router"
import { useUnistyles } from "react-native-unistyles"
import { TabBar } from "@/components/common/TabBar"
import { useNotificationEvents } from "@/hooks/use-notification-events"
import { useWeightReminderSync } from "@/hooks/use-weight-reminder-sync"

const TabsLayout = () => {
  const {
    theme: { colors },
  } = useUnistyles()

  useWeightReminderSync()
  useNotificationEvents()

  return (
    <Tabs
      tabBar={props => <TabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.surface.background },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Dashboard" }} />
      <Tabs.Screen name="diet" options={{ title: "Dieta" }} />
      <Tabs.Screen name="workout" options={{ title: "Treino" }} />
      <Tabs.Screen name="hydration" options={{ title: "Hidratação" }} />
      <Tabs.Screen name="more" options={{ title: "Mais" }} />
      <Tabs.Screen name="weight" />
      <Tabs.Screen name="body-measurements" />
      <Tabs.Screen name="preferences" />
      <Tabs.Screen name="subscription" />
      <Tabs.Screen name="settings" />
    </Tabs>
  )
}

export default TabsLayout
