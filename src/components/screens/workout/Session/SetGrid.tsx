import { Check, Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useWorkoutSession as useWorkoutSessionStore } from "@/stores/workout-session"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "./context"
import {
  SET_ROW_CHECK_SIZE,
  SET_ROW_GAP,
  SET_ROW_HANDLE_WIDTH,
  SET_ROW_LABEL_WIDTH,
  SetRow,
} from "./SetRow"

const { grid: COPY } = WORKOUT_EXECUTION_COPY

const ADD_BORDER_WIDTH = 1.5
const ADD_RADIUS = 14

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
    <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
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
        style={({ pressed }) => [
          styles.add,
          { borderColor: set.addBorder },
          pressed && styles.pressed,
        ]}
      >
        <Plus size={sizes.icon.sm} color={set.addText} />
        <Text variant="sm" color={set.addText} style={styles.addLabel}>
          {COPY.addSet}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii["2xl"],
    paddingTop: spacing[1],
    paddingHorizontal: spacing[2],
    paddingBottom: spacing[2],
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
  },
  addLabel: {
    fontFamily: fonts.bold,
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
