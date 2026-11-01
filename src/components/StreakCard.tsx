import { Flame } from "lucide-react-native"
import { View } from "react-native"
import { useTheme } from "@/contexts/theme"
import type { WorkoutStreak } from "@/types/workout"
import { Panel } from "./Panel"
import { Text } from "./Text"

const DAYS = ["S", "T", "Q", "Q", "S", "S", "D"]

export function StreakCard({ streak }: { streak: WorkoutStreak }) {
  const { colors, spacing, radii, sizes } = useTheme()
  const s = colors.workout.streak
  const days = streak.currentStreakInDays

  return (
    <Panel.Container>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[3] }}>
        <View
          style={{
            width: sizes.iconBox.md,
            height: sizes.iconBox.md,
            borderRadius: radii.lg,
            backgroundColor: s.flameBackground,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Flame size={sizes.icon.lg} color={s.flame} />
        </View>
        <View style={{ flex: 1 }}>
          <Text variant="panelTitle" color={s.title}>
            {days === 0 ? "Comece sua sequência" : `${days} ${days === 1 ? "dia" : "dias"} seguidos`}
          </Text>
          <Text variant="sm" color={s.text}>
            {days === 0 ? "Complete um treino para começar." : "Continue assim — não quebre a corrente!"}
          </Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        {DAYS.map((d, i) => (
          <View key={`${d}-${String(i)}`} style={{ alignItems: "center", gap: spacing[1] }}>
            <View
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: streak.week[i] ? s.dayOn : "transparent",
                borderWidth: streak.week[i] ? 0 : 1.5,
                borderColor: s.dayOff,
              }}
            />
            <Text variant="micro" color={s.text}>
              {d}
            </Text>
          </View>
        ))}
      </View>
    </Panel.Container>
  )
}
