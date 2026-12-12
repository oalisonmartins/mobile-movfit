import { Tabs } from "expo-router"
import { useUnistyles } from "react-native-unistyles"
import { TabBar } from "@/presentation/components/shared/tab-bar"
import { useGoalChangeNotifications } from "@/presentation/hooks/notifications/use-goal-change-notifications"
import { useNotificationEvents } from "@/presentation/hooks/notifications/use-notification-events"
import { useRemindersSync } from "@/presentation/hooks/notifications/use-reminders-sync"
import { useConnectivitySync } from "@/presentation/hooks/use-connectivity-sync"
import { useWeightReminderSync } from "@/presentation/hooks/use-weight-reminder-sync"

const TabsLayout = () => {
  const {
    theme: { colors },
  } = useUnistyles()

  useWeightReminderSync()
  useRemindersSync()
  useGoalChangeNotifications()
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
