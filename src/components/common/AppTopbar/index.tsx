import { router } from "expo-router"
import { Bell, Moon, Sun } from "lucide-react-native"
import { useState } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { NotificationsSheet } from "@/components/common/NotificationsSheet"
import { Topbar } from "@/components/common/Topbar"
import { useMe } from "@/hooks/queries/user/use-me"
import { useDailyProgress } from "@/hooks/use-daily-progress"
import { useNotificationsStore } from "@/stores/notifications"
import { useThemeStore } from "@/stores/theme"
import { getInitials } from "@/utils/get-initials"
import { formatPercent } from "@/utils/numbers/format-percent"

type Props = {
  showGreeting?: boolean
}

export const AppTopbar = ({ showGreeting = false }: Props) => {
  const {
    theme: { scheme },
  } = useUnistyles()
  const setMode = useThemeStore(state => state.setMode)
  const { data: me } = useMe()
  const dailyProgress = useDailyProgress()

  const [open, setOpen] = useState(false)

  const unreadNotificationsCount = useNotificationsStore(
    state => state.items.filter(item => !item.read).length,
  )

  const name = me.name ?? ""

  const summary = dailyProgress.hasData
    ? `${formatPercent(dailyProgress.progress)} do dia · ${dailyProgress.goalsReached} de ${dailyProgress.goalsCount} metas`
    : undefined

  return (
    <>
      <Topbar.Root>
        <Topbar.Avatar
          initials={getInitials(name) || "·"}
          progress={dailyProgress.progress}
          onPress={() => router.navigate("/settings")}
        />
        {showGreeting ? (
          <Topbar.Greeting name={name} summary={summary} />
        ) : (
          <View style={styles.spacer} />
        )}
        <Topbar.Actions>
          <Topbar.Action
            icon={scheme === "dark" ? Sun : Moon}
            onPress={() => setMode(scheme === "dark" ? "light" : "dark")}
            accessibilityLabel={
              scheme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"
            }
          />
          <Topbar.Action
            icon={Bell}
            onPress={() => setOpen(true)}
            accessibilityLabel={`Notificações, ${unreadNotificationsCount} não lidas`}
            badge={unreadNotificationsCount}
          />
        </Topbar.Actions>
      </Topbar.Root>

      <NotificationsSheet visible={open} onClose={() => setOpen(false)} />
    </>
  )
}

const styles = StyleSheet.create({
  spacer: {
    flex: 1,
  },
})
