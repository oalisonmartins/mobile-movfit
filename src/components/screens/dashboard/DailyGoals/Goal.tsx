import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { type AreaName, fonts, radii, sizes, spacing } from "@/constants/theme"

const BAR_HEIGHT = 4
const VALUE_FONT_SIZE = 20
const VALUE_LINE_HEIGHT = 24

type Props = {
  area: AreaName
  icon: IconName
  label: string
  value: string
  description: string
  progress: number
  onPress: () => void
}

export const Goal = ({
  area,
  icon,
  label,
  value,
  description,
  progress,
  onPress,
}: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const accent = colors.area[area].accent
  const width =
    `${Math.round(Math.min(Math.max(progress, 0), 1) * 100)}%` as const

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}, ${description}`}
      style={({ pressed }) => [
        styles.goal,
        { opacity: pressed ? motion.pressedOpacity : 1 },
      ]}
    >
      <View style={styles.label}>
        <Icon name={icon} size={sizes.icon.sm} color={accent} />
        <Text variant="captionStrong" tone="secondary" numberOfLines={1}>
          {label}
        </Text>
      </View>
      <Text numberOfLines={1} adjustsFontSizeToFit style={styles.value}>
        {value}
      </Text>
      <Text variant="micro" tone="muted" numberOfLines={1}>
        {description}
      </Text>
      <View style={[styles.track, { backgroundColor: colors.today.goalTrack }]}>
        <View style={[styles.bar, { width, backgroundColor: accent }]} />
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  goal: {
    flex: 1,
    gap: spacing[1.5],
  },
  label: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
  value: {
    fontFamily: fonts.extrabold,
    fontSize: VALUE_FONT_SIZE,
    lineHeight: VALUE_LINE_HEIGHT,
    fontVariant: ["tabular-nums"],
  },
  track: {
    height: BAR_HEIGHT,
    borderRadius: radii.full,
    overflow: "hidden",
  },
  bar: {
    height: BAR_HEIGHT,
    borderRadius: radii.full,
  },
})
