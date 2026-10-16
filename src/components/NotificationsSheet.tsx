import { BellOff, Droplet, Dumbbell, Scale } from "lucide-react-native"
import { View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { useNotificationsStore } from "@/stores/notifications"
import type { AppNotification } from "@/types/notification"
import { formatRelativeTime } from "@/utils/dates/format-relative-time"
import { BottomSheet } from "./BottomSheet"
import { Button } from "./Button"
import { EmptyState } from "./Feedback"
import { type IconComponent, Text } from "./Text"

const ICONS: Record<AppNotification["type"], IconComponent> = { weight: Scale, water: Droplet, workout: Dumbbell }

export function NotificationsSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { colors, radii, spacing, sizes } = useTheme()
  const n = colors.notification
  const items = useNotificationsStore(s => s.items)
  const markAllRead = useNotificationsStore(s => s.markAllRead)
  const hasUnread = items.some(i => !i.read)

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Notificações" description="Lembretes e avisos do Movfit">
      {items.length === 0 ? (
        <EmptyState variant="inline" icon={BellOff} title="Nenhuma notificação por aqui ainda." />
      ) : (
        items.map(item => {
          const Icon = ICONS[item.type]
          const t = n.types[item.type]
          return (
            <View
              key={item.id}
              style={{
                flexDirection: "row",
                gap: spacing[3],
                padding: spacing[3],
                borderRadius: radii.lg,
                borderWidth: 1,
                borderColor: n.itemBorder,
                backgroundColor: n.itemBackground,
              }}
            >
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: radii.md,
                  backgroundColor: t.background,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={sizes.icon.md} color={t.icon} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text variant="bodyStrong" color={n.title}>
                  {item.message}
                </Text>
                <Text variant="caption" color={n.time}>
                  {formatRelativeTime(item.receivedAt)}
                </Text>
              </View>
              {!item.read ? (
                <View
                  accessibilityLabel="Não lida"
                  style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: n.unreadDot, marginTop: 6 }}
                />
              ) : null}
            </View>
          )
        })
      )}
      {hasUnread ? <Button label="Marcar todas como lidas" variant="outline" onPress={markAllRead} fullWidth /> : null}
    </BottomSheet>
  )
}
