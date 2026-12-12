import { Settings } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { NotificationItem } from "@/presentation/components/screens/notifications/notification-item"
import { IconButton } from "@/presentation/components/shared/button"
import { EmptyState } from "@/presentation/components/shared/empty-state"
import { Icon } from "@/presentation/components/shared/icon"
import { BackHeader, Screen } from "@/presentation/components/shared/layout"
import { Text } from "@/presentation/components/shared/text"
import { NOTIFICATIONS_COPY } from "@/presentation/copies/screens/notifications"
import type { NotificationsState } from "@/presentation/hooks/screens/use-notifications"

const EMPTY_ICON_SIZE = 40

type Props = NotificationsState

export const NotificationsScreen = ({
  groups,
  isEmpty,
  onBack,
  onSettingsPress,
  onNotificationPress,
}: Props) => {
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
          {groups.map(group => (
            <View key={group.title} style={styles.group}>
              <Text variant="label" tone="muted" style={styles.groupTitle}>
                {group.title}
              </Text>
              {group.items.map(item => (
                <NotificationItem
                  key={item.id}
                  type={item.type}
                  title={item.title}
                  body={item.body}
                  time={item.time}
                  isUnread={item.isUnread}
                  onPress={() => onNotificationPress(item.notification)}
                />
              ))}
            </View>
          ))}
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
