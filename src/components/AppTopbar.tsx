import { useState } from "react"

import { useMe } from "@/api/profile"
import { initials } from "@/lib/format"
import { useNotificationsStore } from "@/stores/notifications"
import { useTheme } from "@/theme/ThemeProvider"
import { Topbar } from "./Layout"
import { NotificationsSheet } from "./NotificationsSheet"

/** Topbar das telas com dock: usuário logado, tema e notificações */
export function AppTopbar() {
  const { toggle } = useTheme()
  const { data: user } = useMe()
  const unread = useNotificationsStore(s => s.items.filter(i => !i.read).length)
  const [open, setOpen] = useState(false)
  const name = user?.name ?? ""

  return (
    <>
      <Topbar
        name={name}
        initials={initials(name) || "·"}
        onToggleTheme={toggle}
        onNotifications={() => setOpen(true)}
        unread={unread}
      />
      <NotificationsSheet visible={open} onClose={() => setOpen(false)} />
    </>
  )
}
