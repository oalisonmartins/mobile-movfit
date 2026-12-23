import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BELL_SIZE,
  DOT_RING,
  DOT_SIZE,
  GREETING_FONT_SIZE,
  GREETING_LINE_HEIGHT,
} from "@/presentation/constants/dashboard/today-header"
import { TODAY_COPY } from "@/presentation/copies/screens/today"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { Topbar } from "@/shared/components/topbar"
import { fonts, radii, sizes, spacing } from "@/shared/theme"

interface TodayHeaderProps {
  initials: string
  progress: number
  dateLabel: string
  greeting: string
  unreadNotificationsCount: number
  onAvatarPress: () => void
  onNotificationsPress: () => void
}

export function TodayHeader({
  initials,
  progress,
  dateLabel,
  greeting,
  unreadNotificationsCount,
  onAvatarPress,
  onNotificationsPress,
}: TodayHeaderProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <Topbar.Avatar
        initials={initials}
        progress={progress}
        onPress={onAvatarPress}
      />

      <View style={styles.texts}>
        <Text variant="captionStrong" tone="muted">
          {dateLabel}
        </Text>

        <Text
          variant="pageTitle"
          accessibilityRole="header"
          numberOfLines={1}
          style={styles.greeting}
        >
          {greeting}
        </Text>
      </View>

      <Pressable
        onPress={onNotificationsPress}
        accessibilityRole="button"
        accessibilityLabel={TODAY_COPY.notificationsLabel(
          unreadNotificationsCount,
        )}
        style={({ pressed }) => {
          return [styles.bell, { opacity: pressed ? motion.pressedOpacity : 1 }]
        }}
      >
        <Icon name="bell" size={BELL_SIZE} color={colors.text.primary} />

        {unreadNotificationsCount > 0 && <View style={styles.dot} />}
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[3],
    },
    texts: {
      flex: 1,
    },
    greeting: {
      fontFamily: fonts.extrabold,
      fontSize: GREETING_FONT_SIZE,
      lineHeight: GREETING_LINE_HEIGHT,
    },
    bell: {
      width: sizes.minTouch,
      height: sizes.minTouch,
      alignItems: "center",
      justifyContent: "center",
    },
    dot: {
      position: "absolute",
      top: 8,
      right: 9,
      width: DOT_SIZE + DOT_RING * 2,
      height: DOT_SIZE + DOT_RING * 2,
      borderRadius: radii.full,
      borderWidth: DOT_RING,
      backgroundColor: theme.colors.today.bellDot,
      borderColor: theme.colors.today.bellDotRing,
    },
  }
})
