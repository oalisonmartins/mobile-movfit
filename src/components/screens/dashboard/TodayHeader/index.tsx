import { useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { NotificationsSheet } from "@/components/common/NotificationsSheet"
import { Text } from "@/components/common/Text"
import { Topbar } from "@/components/common/Topbar"
import { fonts, radii, sizes, spacing } from "@/constants/theme"
import { TODAY_COPY } from "@/copies/screens/today"

const BELL_SIZE = 22
const DOT_SIZE = 8
const DOT_RING = 2
const GREETING_FONT_SIZE = 22
const GREETING_LINE_HEIGHT = 26

type Props = {
  initials: string
  progress: number
  dateLabel: string
  greeting: string
  unreadNotificationsCount: number
  onAvatarPress: () => void
}

export const TodayHeader = ({
  initials,
  progress,
  dateLabel,
  greeting,
  unreadNotificationsCount,
  onAvatarPress,
}: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const todayColors = colors.today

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
        onPress={() => setIsNotificationsOpen(true)}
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
        {unreadNotificationsCount > 0 ? (
          <View
            style={[
              styles.dot,
              {
                backgroundColor: todayColors.bellDot,
                borderColor: todayColors.bellDotRing,
              },
            ]}
          />
        ) : null}
      </Pressable>

      <NotificationsSheet
        visible={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />
    </View>
  )
}

const styles = StyleSheet.create({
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
  },
})
