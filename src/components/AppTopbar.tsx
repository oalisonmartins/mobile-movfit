import { router } from "expo-router"
import { Bell, Moon, Sun } from "lucide-react-native"
import { useState } from "react"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { useMe } from "@/hooks/queries/user/use-me"
import { useNotificationsStore } from "@/stores/notifications"
import { getInitials } from "@/utils/get-initials"
import { NotificationsSheet } from "./NotificationsSheet"
import { Topbar } from "./Topbar"

export function AppTopbar({ showGreeting = false }: { showGreeting?: boolean }) {
  const { toggle, scheme } = useTheme()
  const { data: me } = useMe()

  const [open, setOpen] = useState(false)

  const unreadNotificationsCount = useNotificationsStore(state => state.items.filter(item => !item.read).length)

  const name = me.name ?? ""

  return (
    <>
      <Topbar.Root>
        <Topbar.Avatar initials={getInitials(name) || "·"} onPress={() => router.navigate("/settings")} />
        {showGreeting ? <Topbar.Greeting name={name} /> : <View style={styles.spacer} />}
        <Topbar.Actions>
          <Topbar.Action
            icon={scheme === "dark" ? Sun : Moon}
            onPress={toggle}
            accessibilityLabel={scheme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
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
