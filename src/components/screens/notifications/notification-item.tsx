import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/shared/icon"
import { Text } from "@/components/shared/text"
import {
  ICON_SIZE,
  ICON_TILE_RADIUS,
  ICON_TILE_SIZE,
  ICONS,
} from "@/constants/notifications/notification-item"
import { radii, spacing } from "@/constants/theme"
import { NOTIFICATIONS_COPY } from "@/copies/screens/notifications"
import type { AppNotification } from "@/types/notification"

interface NotificationItemProps {
  type: AppNotification["type"]
  title: string
  body: string
  time: string
  isUnread: boolean
  onPress: () => void
}

export const NotificationItem = ({
  type,
  title,
  body,
  time,
  isUnread,
  onPress,
}: NotificationItemProps) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const notificationColors = colors.notification
  const typeColors = notificationColors.types[type]
  const accessibilityLabel = [
    title,
    body,
    time,
    isUnread ? NOTIFICATIONS_COPY.unread : "",
  ]
    .filter(Boolean)
    .join(". ")

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.item,
        {
          backgroundColor: isUnread
            ? notificationColors.unreadCardBackground
            : notificationColors.cardBackground,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      <View
        style={[styles.iconTile, { backgroundColor: typeColors.background }]}
      >
        <Icon name={ICONS[type]} size={ICON_SIZE} color={typeColors.icon} />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="bodyStrong" style={styles.title}>
            {title}
          </Text>

          {!!time && (
            <Text variant="caption" tone="muted">
              {time}
            </Text>
          )}
        </View>

        <Text variant="sm" tone="secondary">
          {body}
        </Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    gap: spacing[3],
    padding: spacing[3.5],
    borderRadius: radii["2xl"],
  },
  iconTile: {
    width: ICON_TILE_SIZE,
    height: ICON_TILE_SIZE,
    borderRadius: ICON_TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    gap: spacing[0.5],
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing[2],
  },
  title: {
    flex: 1,
  },
})
