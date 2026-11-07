import { BedSingle, Dumbbell } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { WEEK_DAY_LABELS } from "@/constants/labels"
import { describeWorkoutDay } from "@/utils/workouts/describe-workout-day"
import { findNextWorkoutDay } from "@/utils/workouts/find-next-workout-day"
import { useTodayWorkout } from "./context"

export const Summary = () => {
  const {
    theme: { colors, radii, spacing, sizes },
  } = useUnistyles()
  const { workoutDays, today, workoutDay, isRestDay } = useTodayWorkout()
  const tone = isRestDay ? colors.workout.rest : colors.workout.today
  const Icon = isRestDay ? BedSingle : Dumbbell
  const nextWorkoutDay = isRestDay ? findNextWorkoutDay(workoutDays, today) : undefined

  const title = isRestDay || !workoutDay ? "Dia de descanso" : workoutDay.name
  const description = nextWorkoutDay
    ? `Próximo: ${WEEK_DAY_LABELS[nextWorkoutDay.weekDay]} · ${nextWorkoutDay.name}`
    : describeWorkoutDay(workoutDay)

  return (
    <View style={[styles.container, { gap: spacing[3] }]}>
      <View style={[styles.icon, { borderRadius: radii.lg, backgroundColor: tone.background }]}>
        <Icon size={sizes.icon.lg} color={tone.icon} />
      </View>

      <View style={styles.texts}>
        <Text variant="bodyStrong" numberOfLines={1}>
          {title}
        </Text>
        <Text variant="sm" tone="muted" numberOfLines={2}>
          {description}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
    gap: 2,
  },
})
