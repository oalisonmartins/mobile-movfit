import { Flame } from "lucide-react-native"
import { View } from "react-native"
import { useTheme } from "@/contexts/theme"
import type { WorkoutStreak } from "@/types/workout"
import { Panel } from "./Panel"
import { Text } from "./Text"

export function StreakCard({ streak }: { streak: WorkoutStreak }) {
  const { colors, spacing, radii, sizes } = useTheme()
  const streakColors = colors.workout.streak
  const days = streak.currentStreakInDays

  return (
    <Panel.Container>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[3] }}>
        <View
          style={{
            width: sizes.iconBox.md,
            height: sizes.iconBox.md,
            borderRadius: radii.lg,
            backgroundColor: streakColors.flameBackground,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Flame size={sizes.icon.lg} color={streakColors.flame} />
        </View>
        <View style={{ flex: 1 }}>
          <Text variant="panelTitle" color={streakColors.title}>
            {days === 0 ? "Comece sua sequência" : `${days} ${days === 1 ? "dia seguido" : "dias seguidos"}`}
          </Text>
          <Text variant="sm" color={streakColors.text}>
            {days === 0 ? "Conclua um treino para começar." : "Não quebre a corrente."}
          </Text>
        </View>
      </View>
    </Panel.Container>
  )
}
