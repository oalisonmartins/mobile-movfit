import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import type { AppNotification } from "@/application/contracts/notification"
import {
  ICON_SIZE,
  ICON_TILE_RADIUS,
  ICON_TILE_SIZE,
  ICONS,
} from "@/presentation/constants/notifications/notification-item"
import { NOTIFICATIONS_COPY } from "@/presentation/copies/screens/notifications"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface NotificationItemProps {
  type: AppNotification["type"]
  title: string
  body: string
  time: string
  isUnread: boolean
  onPress: () => void
}

export function NotificationItem({
  type,
  title,
  body,
  time,
  isUnread,
  onPress,
}: NotificationItemProps) {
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
      style={({ pressed }) => {
        return [
          styles.item,
          {
            backgroundColor: isUnread
              ? notificationColors.unreadCardBackground
              : notificationColors.cardBackground,
            opacity: pressed ? motion.pressedOpacity : 1,
          },
        ]
      }}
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
            <Text
              variant={isUnread ? "captionStrong" : "caption"}
              tone={isUnread ? "brand" : "muted"}
            >
              {time}
            </Text>
          )}

          {isUnread && (
            <View
              accessibilityElementsHidden
              style={[
                styles.unreadDot,
                { backgroundColor: colors.palette.brandBar },
              ]}
            />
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
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing[2],
  },
  unreadDot: {
    width: spacing[2],
    height: spacing[2],
    borderRadius: radii.full,
  },
  title: {
    flex: 1,
  },
})
