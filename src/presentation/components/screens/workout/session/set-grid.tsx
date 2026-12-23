import { Check, Plus } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { useWorkoutSession as useWorkoutSessionStore } from "@/application/stores/workout-session"
import {
  ADD_BORDER_WIDTH,
  ADD_RADIUS,
} from "@/presentation/constants/workout/session/set-grid"
import {
  SET_ROW_CHECK_SIZE,
  SET_ROW_GAP,
  SET_ROW_HANDLE_WIDTH,
  SET_ROW_LABEL_WIDTH,
} from "@/presentation/constants/workout/session/set-row"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { getSetLabels } from "@/presentation/helpers/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { SortableList } from "@/shared/components/sortable-list"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, sizes, spacing } from "@/shared/theme"
import { SetRow } from "./set-row"

const { grid: COPY } = WORKOUT_EXECUTION_COPY

export function SetGrid() {
  const {
    theme: { colors },
  } = useUnistyles()
  const { exercise, exerciseIndex, setTypeOptions } = useWorkoutSession()
  const { units } = useUnitSystem()
  const addSet = useWorkoutSessionStore(({ actions }) => {
    return actions.addSet
  })
  const moveSet = useWorkoutSessionStore(({ actions }) => {
    return actions.moveSet
  })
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
        onReorder={(from, to) => {
          moveSet({ exerciseIndex, from, to })
        }}
      >
        {exercise.sets.map((workoutSet, setIndex) => {
          return (
            <SortableList.Item key={workoutSet.id} index={setIndex}>
              <SetRow
                workoutSet={workoutSet}
                setIndex={setIndex}
                label={labels[setIndex] ?? ""}
              />
            </SortableList.Item>
          )
        })}
      </SortableList.Root>

      <Pressable
        onPress={() => {
          addSet(exerciseIndex)
        }}
        accessibilityRole="button"
        style={({ pressed }) => {
          return [styles.add, pressed && styles.pressed]
        }}
      >
        <Plus size={sizes.icon.sm} color={set.addText} />

        <Text variant="sm" color={set.addText} style={styles.addLabel}>
          {COPY.addSet}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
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
  }
})
