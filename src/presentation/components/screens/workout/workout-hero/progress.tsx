import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"
import { clampProgress } from "@/utils/numbers/clamp-progress"

interface ProgressProps {
  completed: number
  total: number
}

export const Progress = ({ completed, total }: ProgressProps) => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const hero = colors.workout.hero
  const progress = clampProgress(total === 0 ? 0 : completed / total)

  return (
    <View style={{ gap: spacing[1.5] }}>
      <View
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: total, now: completed }}
        style={{
          height: sizes.progress.height,
          borderRadius: radii.full,
          backgroundColor: hero.progressTrack,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            borderRadius: radii.full,
            backgroundColor: hero.progressFill,
          }}
        />
      </View>

      <Text variant="sm" color={colors.panel.featured.text}>
        {completed} de {total} séries concluídas
      </Text>
    </View>
  )
}
