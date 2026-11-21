import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { type AreaName, fonts, radii, spacing } from "@/constants/theme"
import type { WeekBar } from "@/utils/dashboard/summarize-week"
import { Bars } from "./Bars"

const ACCENT_WIDTH = 4
const VALUE_FONT_SIZE = 22
const VALUE_LINE_HEIGHT = 26

type Props = {
  area: AreaName
  label: string
  value: string
  description: string
  bars: WeekBar[]
  isGoalBars: boolean
  onPress: () => void
}

export const WeeklyAreaRow = ({
  area,
  label,
  value,
  description,
  bars,
  isGoalBars,
  onPress,
}: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const areaColors = colors.area[area]

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}, ${description}`}
      style={({ pressed }) => [
        styles.row,
        {
          borderTopColor: colors.today.agendaDivider,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
      ]}
    >
      <View style={[styles.accent, { backgroundColor: areaColors.accent }]} />
      <View style={styles.texts}>
        <Text variant="captionStrong" color={areaColors.ink}>
          {label}
        </Text>
        <Text style={styles.value}>{value}</Text>
        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>
      <Bars area={area} bars={bars} isGoalBars={isGoalBars} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3.5],
    paddingVertical: spacing[4],
    borderTopWidth: StyleSheet.hairlineWidth * 2,
  },
  accent: {
    width: ACCENT_WIDTH,
    alignSelf: "stretch",
    borderRadius: radii.full,
  },
  texts: {
    flex: 1,
    gap: spacing[0.5],
  },
  value: {
    fontFamily: fonts.extrabold,
    fontSize: VALUE_FONT_SIZE,
    lineHeight: VALUE_LINE_HEIGHT,
    fontVariant: ["tabular-nums"],
  },
})
