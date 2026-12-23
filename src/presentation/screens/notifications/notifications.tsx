import { Settings } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { NotificationItem } from "@/presentation/components/screens/notifications/notification-item"
import { NOTIFICATIONS_COPY } from "@/presentation/copies/screens/notifications"
import type { UseNotificationsScreenReturn } from "@/presentation/hooks/screens/notifications/use-notifications"
import { IconButton } from "@/shared/components/button"
import { EmptyState } from "@/shared/components/empty-state"
import { Icon } from "@/shared/components/icon"
import { BackHeader, Screen } from "@/shared/components/layout"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

const EMPTY_ICON_SIZE = 40

interface NotificationsScreenProps extends UseNotificationsScreenReturn {}

export function NotificationsScreen({
  groups,
  isEmpty,
  onBack,
  onSettingsPress,
  onNotificationPress,
}: NotificationsScreenProps) {
  return (
    <Screen
      hasDock={false}
      header={
        <BackHeader
          title={NOTIFICATIONS_COPY.title}
          onBack={onBack}
          right={
            <IconButton
              icon={Settings}
              tone="ghost"
              accessibilityLabel={NOTIFICATIONS_COPY.settings}
              onPress={onSettingsPress}
            />
          }
        />
      }
    >
      {isEmpty ? (
        <View style={styles.empty}>
          <EmptyState.Root alignment="center">
            <EmptyState.Illustration>
              <Icon name="bell" size={EMPTY_ICON_SIZE} />
            </EmptyState.Illustration>
            <EmptyState.Heading
              title={NOTIFICATIONS_COPY.emptyTitle}
              description={NOTIFICATIONS_COPY.emptyDescription}
            />
          </EmptyState.Root>
        </View>
      ) : (
        <>
          {groups.map(group => {
            return (
              <View key={group.title} style={styles.group}>
                <Text variant="label" tone="muted" style={styles.groupTitle}>
                  {group.title}
                </Text>
                {group.items.map(item => {
                  return (
                    <NotificationItem
                      key={item.id}
                      type={item.type}
                      title={item.title}
                      body={item.body}
                      time={item.time}
                      isUnread={item.isUnread}
                      onPress={() => {
                        return onNotificationPress(item.notification)
                      }}
                    />
                  )
                })}
              </View>
            )
          })}
          <Text variant="caption" tone="muted" style={styles.footer}>
            {NOTIFICATIONS_COPY.footer}
          </Text>
        </>
      )}
    </Screen>
  )
}

const styles = StyleSheet.create({
  empty: {
    paddingTop: spacing[10],
  },
  group: {
    gap: spacing[1.5],
  },
  groupTitle: {
    paddingHorizontal: spacing[1],
  },
  footer: {
    textAlign: "center",
  },
})
