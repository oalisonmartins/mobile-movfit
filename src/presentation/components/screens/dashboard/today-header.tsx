import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BELL_SIZE,
  DOT_RING,
  DOT_SIZE,
  GREETING_FONT_SIZE,
  GREETING_LINE_HEIGHT,
} from "@/constants/dashboard/today-header"
import { fonts, radii, sizes, spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"
import { Topbar } from "@/presentation/components/shared/topbar"
import { TODAY_COPY } from "@/presentation/copies/screens/today"

interface TodayHeaderProps {
  initials: string
  progress: number
  dateLabel: string
  greeting: string
  unreadNotificationsCount: number
  onAvatarPress: () => void
  onNotificationsPress: () => void
}

export const TodayHeader = ({
  initials,
  progress,
  dateLabel,
  greeting,
  unreadNotificationsCount,
  onAvatarPress,
  onNotificationsPress,
}: TodayHeaderProps) => {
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
        style={({ pressed }) => [
          styles.bell,
          { opacity: pressed ? motion.pressedOpacity : 1 },
        ]}
      >
        <Icon name="bell" size={BELL_SIZE} color={colors.text.primary} />

        {unreadNotificationsCount > 0 && <View style={styles.dot} />}
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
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
}))
