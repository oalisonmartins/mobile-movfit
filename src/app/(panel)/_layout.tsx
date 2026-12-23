import { Tabs } from "expo-router"
import { useUnistyles } from "react-native-unistyles"
import { TabBar } from "@/presentation/components/tab-bar"
import { useGoalChangeNotifications } from "@/presentation/hooks/notifications/use-goal-change-notifications"
import { useNotificationEvents } from "@/presentation/hooks/notifications/use-notification-events"
import { useRemindersSync } from "@/presentation/hooks/notifications/use-reminders-sync"
import { useConnectivitySync } from "@/presentation/hooks/use-connectivity-sync"
import { useWeightReminderSync } from "@/presentation/hooks/use-weight-reminder-sync"

export default function TabsLayout() {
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
      tabBar={props => {
        return <TabBar {...props} />
      }}
      screenOptions={{
        headerShown: false,
        sceneStyle: {
          backgroundColor: colors.surface.background,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Hoje",
        }}
      />
      <Tabs.Screen
        name="active-diet/index"
        options={{
          title: "Dieta ativa",
        }}
      />
      <Tabs.Screen
        name="workout-plan/index"
        options={{
          title: "Plano de treino",
        }}
      />
      <Tabs.Screen
        name="progress/index"
        options={{
          title: "Progresso",
        }}
      />
    </Tabs>
  )
}
