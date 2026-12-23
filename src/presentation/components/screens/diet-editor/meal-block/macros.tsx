import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import type { MealMacroKey } from "@/application/adapters/diet"
import { BAR_HEIGHT } from "@/presentation/constants/diet-editor/meal-block"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

type Macro = {
  key: MealMacroKey
  label: string
  valueLabel: string
  isOnTarget: boolean
  progress: number
}

interface MacrosProps {
  macros: Macro[]
}

export function Macros({ macros }: MacrosProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietEditor } = colors
  const macroColors: Record<MealMacroKey, string> = {
    proteinsInGrams: colors.progress.macros.protein,
    carbohydratesInGrams: colors.progress.macros.carbs,
    fatsInGrams: colors.progress.macros.fat,
  }

  if (macros.length === 0) {
    return null
  }

  return (
    <View style={styles.container}>
      {macros.map(macro => {
        return (
          <View
            key={macro.key}
            style={styles.macro}
            accessible
            accessibilityLabel={`${macro.label}: ${macro.valueLabel}`}
          >
            <Text variant="caption" tone="muted">
              {macro.label}
            </Text>

            <Text
              variant="captionStrong"
              color={macro.isOnTarget ? dietEditor.onTarget : dietEditor.over}
            >
              {macro.valueLabel}
            </Text>

            <View
              style={[
                styles.track,
                { backgroundColor: dietEditor.progressTrack },
              ]}
            >
              <View
                style={[
                  styles.fill,
                  {
                    width: `${Math.round(macro.progress * 100)}%`,
                    backgroundColor: macroColors[macro.key],
                  },
                ]}
              />
            </View>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing[3],
    paddingBottom: spacing[3],
  },
  macro: {
    flex: 1,
    gap: spacing[1],
  },
  track: {
    height: BAR_HEIGHT,
    borderRadius: radii.full,
    overflow: "hidden",
  },
  fill: {
    height: BAR_HEIGHT,
    borderRadius: radii.full,
  },
})
