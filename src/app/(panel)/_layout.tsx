import { Tabs } from "expo-router"
import { useUnistyles } from "react-native-unistyles"
import { TabBar } from "@/components/common/TabBar"
import { useConnectivitySync } from "@/hooks/use-connectivity-sync"
import { useNotificationEvents } from "@/hooks/notifications/use-notification-events"
import { useRemindersSync } from "@/hooks/notifications/use-reminders-sync"
import { useWeightReminderSync } from "@/hooks/use-weight-reminder-sync"

const TabsLayout = () => {
  const {
    theme: { colors },
  } = useUnistyles()

  useWeightReminderSync()
  useRemindersSync()
  useConnectivitySync()
  useNotificationEvents()

  return (
    <Tabs
      tabBar={props => <TabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.surface.background },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Hoje" }} />
      <Tabs.Screen name="diet/index" options={{ title: "Dieta" }} />
      <Tabs.Screen name="workout/index" options={{ title: "Treino" }} />
      <Tabs.Screen name="progress/index" options={{ title: "Progresso" }} />
    </Tabs>
  )
}

export default TabsLayout
