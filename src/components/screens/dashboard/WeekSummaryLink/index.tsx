import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"

const ICON_TILE_SIZE = 40
const ICON_TILE_RADIUS = 12
const ICON_SIZE = 20

type Props = {
  title: string
  description: string
  onPress: () => void
}

export const WeekSummaryLink = ({ title, description, onPress }: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const workoutArea = colors.area.workout

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={`${title}. ${description}`}
      style={({ pressed }) => [
        styles.link,
        {
          backgroundColor: colors.surface.card,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      <View style={[styles.iconTile, { backgroundColor: workoutArea.soft }]}>
        <Icon name="calendar" size={ICON_SIZE} color={workoutArea.accent} />
      </View>
      <View style={styles.texts}>
        <Text variant="bodyStrong">{title}</Text>
        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>
      <Icon
        name="chevronRight"
        size={sizes.icon.md}
        color={colors.text.muted}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  link: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[4],
    borderRadius: radii["2xl"] + spacing[1],
  },
  iconTile: {
    width: ICON_TILE_SIZE,
    height: ICON_TILE_SIZE,
    borderRadius: ICON_TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
  },
})
