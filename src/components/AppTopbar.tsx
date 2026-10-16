import { useState } from "react"
import { useTheme } from "@/contexts/theme"
import { useMe } from "@/hooks/queries/user/use-me"
import { useNotificationsStore } from "@/stores/notifications"
import { getInitials } from "@/utils/get-initials"
import { Topbar } from "./Layout"
import { NotificationsSheet } from "./NotificationsSheet"

export function AppTopbar() {
  const { toggle } = useTheme()
  const { data: me } = useMe()

  const [open, setOpen] = useState(false)

  const unread = useNotificationsStore(s => s.items.filter(i => !i.read).length)

  const name = me.name ?? ""

  return (
    <>
      <Topbar
        name={name}
        initials={getInitials(name) || "·"}
        onToggleTheme={toggle}
        onNotifications={() => setOpen(true)}
        unread={unread}
      />
      <NotificationsSheet visible={open} onClose={() => setOpen(false)} />
    </>
  )
}
