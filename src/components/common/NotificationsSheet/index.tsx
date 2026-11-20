import notifee from "@notifee/react-native"
import { router } from "expo-router"
import {
  BellOff,
  Droplet,
  Dumbbell,
  type LucideIcon,
  Scale,
} from "lucide-react-native"
import { useState } from "react"
import { Pressable, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { EmptyState } from "@/components/common/Feedback"
import { SegmentedTabs } from "@/components/common/Input"
import { Text } from "@/components/common/Text"
import { NOTIFICATION_ROUTES } from "@/constants/notifications"
import { useNotificationsStore } from "@/stores/notifications"
import type { AppNotification } from "@/types/notification"
import { formatRelativeTime } from "@/utils/dates/format-relative-time"

const ICONS: Record<AppNotification["type"], LucideIcon> = {
  weight: Scale,
  water: Droplet,
  workout: Dumbbell,
}

type NotificationsFilter = "all" | "unread"

type Props = {
  visible: boolean
  onClose: () => void
}

export const NotificationsSheet = ({ visible, onClose }: Props) => {
  const {
    theme: { colors, radii, spacing, sizes },
  } = useUnistyles()
  const n = colors.notification
  const items = useNotificationsStore(s => s.items)
  const markAllRead = useNotificationsStore(s => s.markAllRead)
  const hasUnread = items.some(i => !i.read)
  const markAsRead = useNotificationsStore(state => state.markAsRead)
  const [filter, setFilter] = useState<NotificationsFilter>("all")

  const unreadItems = items.filter(item => !item.read)
  const visibleItems = filter === "unread" ? unreadItems : items

  const filterOptions = [
    { value: "all", label: "Todas" },
    { value: "unread", label: `Não lidas (${unreadItems.length})` },
  ] satisfies { value: NotificationsFilter; label: string }[]

  const openNotification = async (notification: AppNotification) => {
    markAsRead(notification.id)
    onClose()
    router.navigate(NOTIFICATION_ROUTES[notification.type])

    if (!notification.sourceId) return

    try {
      await notifee.cancelDisplayedNotification(notification.sourceId)
    } catch {
      toast.error("Não foi possível remover a notificação da bandeja")
    }
  }

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Notificações"
      description="Lembretes e avisos do Movfit"
    >
      {items.length > 0 ? (
        <SegmentedTabs
          fullWidth
          options={filterOptions}
          value={filter}
          onChange={setFilter}
        />
      ) : null}
      {visibleItems.length === 0 ? (
        <EmptyState
          variant="inline"
          icon={BellOff}
          title={
            filter === "unread" && items.length > 0
              ? "Você leu todas as notificações."
              : "Nenhuma notificação por aqui ainda."
          }
        />
      ) : (
        visibleItems.map(item => {
          const Icon = ICONS[item.type]
          const t = n.types[item.type]
          return (
            <Pressable
              key={item.id}
              onPress={() => openNotification(item)}
              accessibilityRole="button"
              accessibilityHint="Abre a tela relacionada e marca a notificação como lida"
              style={{
                flexDirection: "row",
                gap: spacing[3],
                padding: spacing[3],
                borderRadius: radii.tile,
                borderWidth: 1,
                borderColor: n.itemBorder,
                backgroundColor: n.itemBackground,
              }}
            >
              <View
                style={{
                  width: sizes.iconBox.md,
                  height: sizes.iconBox.md,
                  borderRadius: radii.lg,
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
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: n.unreadDot,
                    marginTop: 6,
                  }}
                />
              ) : null}
            </Pressable>
          )
        })
      )}
      {hasUnread ? (
        <Button
          label="Marcar todas como lidas"
          variant="outline"
          onPress={markAllRead}
          fullWidth
        />
      ) : null}
    </BottomSheet>
  )
}
