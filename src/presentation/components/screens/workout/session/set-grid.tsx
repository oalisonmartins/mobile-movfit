import { Check, Plus } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"
import {
  ADD_BORDER_WIDTH,
  ADD_RADIUS,
} from "@/constants/workout/session/set-grid"
import {
  SET_ROW_CHECK_SIZE,
  SET_ROW_GAP,
  SET_ROW_HANDLE_WIDTH,
  SET_ROW_LABEL_WIDTH,
} from "@/constants/workout/session/set-row"
import { SortableList } from "@/presentation/components/shared/sortable-list"
import { Text } from "@/presentation/components/shared/text"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useWorkoutSession as useWorkoutSessionStore } from "@/presentation/stores/workout-session"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "./context"
import { SetRow } from "./set-row"

const { grid: COPY } = WORKOUT_EXECUTION_COPY

export const SetGrid = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { exercise, exerciseIndex, setTypeOptions } = useWorkoutSession()
  const { units } = useUnitSystem()
  const addSet = useWorkoutSessionStore(({ actions }) => actions.addSet)
  const moveSet = useWorkoutSessionStore(({ actions }) => actions.moveSet)
  const set = colors.workout.run.set

  const labels = getSetLabels(exercise.sets, setTypeOptions)

  return (
    <View style={styles.card}>
      <View
        importantForAccessibility="no-hide-descendants"
        style={styles.header}
      >
        <View style={{ width: SET_ROW_HANDLE_WIDTH }} />

        <Text
          variant="micro"
          tone="muted"
          style={[styles.column, { width: SET_ROW_LABEL_WIDTH }]}
        >
          {COPY.set}
        </Text>

        <Text variant="micro" tone="muted" style={[styles.column, styles.flex]}>
          {exercise.isBodyweight ? `+${units.weight}` : units.weight}
        </Text>

        <Text variant="micro" tone="muted" style={[styles.column, styles.flex]}>
          {COPY.reps}
        </Text>

        <View style={[styles.checkColumn, { width: SET_ROW_CHECK_SIZE }]}>
          <Check size={sizes.icon.xs} color={colors.text.muted} />
        </View>
      </View>

      <SortableList.Root
        onReorder={(from, to) => moveSet({ exerciseIndex, from, to })}
      >
        {exercise.sets.map((workoutSet, setIndex) => (
          <SortableList.Item key={workoutSet.id} index={setIndex}>
            <SetRow
              workoutSet={workoutSet}
              setIndex={setIndex}
              label={labels[setIndex] ?? ""}
            />
          </SortableList.Item>
        ))}
      </SortableList.Root>

      <Pressable
        onPress={() => addSet(exerciseIndex)}
        accessibilityRole="button"
        style={({ pressed }) => [styles.add, pressed && styles.pressed]}
      >
        <Plus size={sizes.icon.sm} color={set.addText} />

        <Text variant="sm" color={set.addText} style={styles.addLabel}>
          {COPY.addSet}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  card: {
    borderRadius: radii["2xl"],
    paddingTop: spacing[1],
    paddingHorizontal: spacing[2],
    paddingBottom: spacing[2],
    backgroundColor: theme.colors.surface.card,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: SET_ROW_GAP,
    paddingTop: spacing[2],
    paddingBottom: spacing[1],
    paddingRight: spacing[1],
  },
  column: {
    textAlign: "center",
    fontFamily: fonts.bold,
  },
  checkColumn: {
    alignItems: "center",
  },
  flex: {
    flex: 1,
  },
  add: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[1.5],
    height: sizes.minTouch,
    marginTop: spacing[1.5],
    borderWidth: ADD_BORDER_WIDTH,
    borderStyle: "dashed",
    borderRadius: ADD_RADIUS,
    borderColor: theme.colors.workout.run.set.addBorder,
  },
  addLabel: {
    fontFamily: fonts.bold,
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
}))
