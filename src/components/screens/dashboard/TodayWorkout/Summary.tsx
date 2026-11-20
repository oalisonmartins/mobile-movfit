import { BedSingle, Dumbbell } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { WEEK_DAY_LABELS } from "@/constants/labels"
import { describeWorkoutDay } from "@/utils/workouts/describe-workout-day"
import { findNextWorkoutDay } from "@/utils/workouts/find-next-workout-day"
import { useTodayWorkout } from "./context"

export const Summary = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  const { workoutDays, today, workoutDay, isRestDay } = useTodayWorkout()

  styles.useVariants({
    isRestDay,
  })

  const iconColor = isRestDay
    ? colors.workout.rest.icon
    : colors.workout.today.icon
  const Icon = isRestDay ? BedSingle : Dumbbell
  const nextWorkoutDay = isRestDay
    ? findNextWorkoutDay(workoutDays, today)
    : undefined

  const title = isRestDay ? "Dia de descanso" : workoutDay.name
  const description = nextWorkoutDay
    ? `Próximo: ${WEEK_DAY_LABELS[nextWorkoutDay.weekDay]} · ${nextWorkoutDay.name}`
    : describeWorkoutDay(workoutDay)

  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Icon size={sizes.icon.lg} color={iconColor} />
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

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[3],
  },
  icon: {
    width: theme.sizes.iconBox.md,
    height: theme.sizes.iconBox.md,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radii.lg,
    variants: {
      isRestDay: {
        true: {
          backgroundColor: theme.colors.workout.rest.background,
        },
        false: {
          backgroundColor: theme.colors.workout.today.background,
        },
      },
    },
  },
  texts: {
    flex: 1,
    gap: theme.spacing[0.5],
  },
}))
