import { Flame } from "lucide-react-native"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import type { WorkoutStreak } from "@/types/workout"

type Props = {
  streak: WorkoutStreak
}

export const StreakCard = ({ streak }: Props) => {
  const {
    theme: { colors, spacing, radii, sizes },
  } = useUnistyles()
  const streakColors = colors.workout.streak
  const days = streak.currentStreakInDays

  return (
    <Panel.Root>
      <View
        style={{ flexDirection: "row", alignItems: "center", gap: spacing[3] }}
      >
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
            {days === 0
              ? "Comece sua sequência"
              : `${days} ${days === 1 ? "dia seguido" : "dias seguidos"}`}
          </Text>
          <Text variant="sm" color={streakColors.text}>
            {days === 0
              ? "Conclua um treino para começar."
              : "Não quebre a corrente."}
          </Text>
        </View>
      </View>
    </Panel.Root>
  )
}
