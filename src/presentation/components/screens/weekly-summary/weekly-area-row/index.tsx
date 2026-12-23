import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ACCENT_WIDTH,
  VALUE_FONT_SIZE,
  VALUE_LINE_HEIGHT,
} from "@/presentation/constants/weekly-summary/weekly-area-row"
import type { WeekBar } from "@/presentation/helpers/dashboard/summarize-week/types"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"
import type { AreaName } from "@/shared/types/components/area-glow"
import { Bars } from "./bars"

interface WeeklyAreaRowProps {
  area: AreaName
  label: string
  value: string
  description: string
  bars: WeekBar[]
  isGoalBars: boolean
  onPress: () => void
}

export function WeeklyAreaRow({
  area,
  label,
  value,
  description,
  bars,
  isGoalBars,
  onPress,
}: WeeklyAreaRowProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()

  styles.useVariants({ area })

  const areaColors = colors.area[area]

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}, ${description}`}
      style={({ pressed }) => {
        return [styles.row, { opacity: pressed ? motion.pressedOpacity : 1 }]
      }}
    >
      <View style={styles.accent} />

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

const styles = StyleSheet.create(theme => {
  return {
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[3.5],
      paddingVertical: spacing[4],
      borderTopWidth: StyleSheet.hairlineWidth * 2,
      borderTopColor: theme.colors.today.agendaDivider,
    },
    accent: {
      width: ACCENT_WIDTH,
      alignSelf: "stretch",
      borderRadius: radii.full,
      variants: {
        area: {
          today: { backgroundColor: theme.colors.area.today.accent },
          diet: { backgroundColor: theme.colors.area.diet.accent },
          hydration: { backgroundColor: theme.colors.area.hydration.accent },
          workout: { backgroundColor: theme.colors.area.workout.accent },
          progress: { backgroundColor: theme.colors.area.progress.accent },
          profile: { backgroundColor: theme.colors.area.profile.accent },
        },
      },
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
  }
})
