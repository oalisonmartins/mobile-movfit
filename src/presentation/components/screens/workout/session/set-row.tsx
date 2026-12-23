import * as Haptics from "expo-haptics"
import {
  Check,
  ChevronDown,
  NotebookPen,
  PencilLine,
} from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import type { UnitSystem } from "@/application/adapters/profile"
import { fromKilograms, toKilograms } from "@/application/adapters/units"
import { findSetTypeOption } from "@/application/adapters/workout"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { useWorkoutSession as useWorkoutSessionStore } from "@/application/stores/workout-session"
import {
  CHECK_BORDER_WIDTH,
  CHEVRON_STROKE_WIDTH,
  DETAILS_MIN_HEIGHT,
  ROW_BORDER_WIDTH,
  ROW_RADIUS,
  SET_ROW_CHECK_SIZE,
  SET_ROW_GAP,
  SET_ROW_HANDLE_WIDTH,
  SET_ROW_LABEL_WIDTH,
} from "@/presentation/constants/workout/session/set-row"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { getSetTypeColor } from "@/presentation/helpers/workouts/sessions/get-set-type-color"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { SortableList } from "@/shared/components/sortable-list"
import { Text } from "@/shared/components/text"
import type { WorkoutSessionSet } from "@/shared/contracts/workout"
import { toast } from "@/shared/lib/toast"
import { fontSize, fonts, motion, radii, sizes, spacing } from "@/shared/theme"
import { SetInput } from "./set-input"

const { grid: COPY } = WORKOUT_EXECUTION_COPY

interface SetRowProps {
  workoutSet: WorkoutSessionSet
  setIndex: number
  label: string
}

function toDisplayWeight(weightInKg: number | null, unitSystem: UnitSystem) {
  return weightInKg === null ? null : fromKilograms(weightInKg, unitSystem)
}

function formatPlaceholder(value: number | null | undefined) {
  return value === null || value === undefined
    ? "—"
    : String(value).replace(".", ",")
}

export function SetRow({ workoutSet, setIndex, label }: SetRowProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const {
    exercise,
    exerciseIndex,
    previousExercise,
    progression,
    setTypeOptions,
    nextPendingSetId,
    openSetEditor,
  } = useWorkoutSession()
  const updateSet = useWorkoutSessionStore(({ actions }) => {
    return actions.updateSet
  })
  const { unitSystem, units } = useUnitSystem()
  const startRest = useWorkoutSessionStore(({ actions }) => {
    return actions.startRest
  })
  const dismissRestPrompt = useWorkoutSessionStore(({ actions }) => {
    return actions.dismissRestPrompt
  })

  const run = colors.workout.run
  const set = run.set
  const isCompleted = workoutSet.completedAt !== null
  const isCurrent = workoutSet.id === nextPendingSetId
  const previousSet = previousExercise?.sets[setIndex]
  const option = findSetTypeOption(setTypeOptions, workoutSet.typeId)
  const isProgressionSet = option?.category === "working"
  const target = isProgressionSet ? progression?.target : undefined
  const suggestedWeightInKg = target
    ? target.weightInKg
    : (previousSet?.weightInKg ?? null)
  const suggestedReps = target?.reps ?? previousSet?.reps ?? null
  const typeColor = isCompleted
    ? run.setDone.text
    : getSetTypeColor(colors, workoutSet.typeId)
  const details = [
    workoutSet.repsInReserve === null
      ? null
      : `RIR ${workoutSet.repsInReserve}`,
    workoutSet.notes,
  ].filter(detail => {
    return detail !== null
  })
  const hasDetails = details.length > 0
  const canChangeType = !workoutSet.isPlanned

  function toggleCompleted() {
    if (isCompleted) {
      updateSet({
        exerciseIndex,
        setId: workoutSet.id,
        patch: { completedAt: null },
      })
      return
    }

    const reps = workoutSet.reps ?? suggestedReps
    const weightInKg = workoutSet.weightInKg ?? suggestedWeightInKg

    if (reps === null) {
      toast.error(COPY.missingReps)
      return
    }

    updateSet({
      exerciseIndex,
      setId: workoutSet.id,
      patch: { reps, weightInKg, completedAt: new Date().toISOString() },
    })
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)

    const nextSet = exercise.sets[setIndex + 1]

    if (exercise.restTimeInSeconds > 0 && nextSet?.typeId !== "DROP_SET") {
      startRest(exercise.restTimeInSeconds)
      return
    }

    dismissRestPrompt()
  }

  function getCheckColor() {
    if (isCompleted) {
      return run.setDone.check
    }
    if (isCurrent) {
      return set.addText
    }

    return set.border
  }

  function openDetails() {
    openSetEditor({ setId: workoutSet.id, mode: "details" })
  }

  return (
    <SortableList.Surface
      liftedStyle={{
        backgroundColor: set.liftedBackground,
        borderColor: set.liftedBorder,
      }}
      style={[
        styles.container,
        {
          borderColor: isCurrent ? set.currentBorder : "transparent",
          backgroundColor: isCompleted
            ? run.setDone.background
            : colors.surface.card,
        },
      ]}
    >
      <View style={styles.row}>
        <SortableList.Handle accessibilityLabel={COPY.describeReorder(label)} />

        {canChangeType ? (
          <Pressable
            onPress={() => {
              openSetEditor({ setId: workoutSet.id, mode: "type" })
            }}
            accessibilityRole="button"
            accessibilityLabel={COPY.describeType(
              label,
              option?.label ?? "",
              true,
            )}
            style={({ pressed }) => {
              return [styles.label, pressed && styles.pressed]
            }}
          >
            <Text color={typeColor} style={styles.labelText}>
              {label}
            </Text>

            <ChevronDown
              size={sizes.icon.xs}
              color={typeColor}
              strokeWidth={CHEVRON_STROKE_WIDTH}
            />
          </Pressable>
        ) : (
          <View
            accessible
            accessibilityLabel={COPY.describeType(
              label,
              option?.label ?? "",
              false,
            )}
            style={styles.label}
          >
            <Text color={typeColor} style={styles.labelText}>
              {label}
            </Text>
          </View>
        )}

        <SetInput
          value={toDisplayWeight(workoutSet.weightInKg, unitSystem)}
          placeholder={formatPlaceholder(
            toDisplayWeight(suggestedWeightInKg, unitSystem),
          )}
          isDecimal
          isCompleted={isCompleted}
          accessibilityLabel={COPY.describeWeight(label, units.weight)}
          onCommit={weight => {
            updateSet({
              exerciseIndex,
              setId: workoutSet.id,
              patch: {
                weightInKg:
                  weight === null ? null : toKilograms(weight, unitSystem),
              },
            })
          }}
        />

        <SetInput
          value={workoutSet.reps}
          placeholder={formatPlaceholder(suggestedReps)}
          isCompleted={isCompleted}
          accessibilityLabel={COPY.describeReps(label)}
          onCommit={reps => {
            updateSet({
              exerciseIndex,
              setId: workoutSet.id,
              patch: { reps },
            })
          }}
        />

        <Pressable
          onPress={toggleCompleted}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: isCompleted }}
          accessibilityLabel={COPY.describeComplete(label)}
          style={({ pressed }) => {
            return [
              styles.check,
              isCompleted
                ? { backgroundColor: run.setDone.checkBackground }
                : {
                    borderWidth: CHECK_BORDER_WIDTH,
                    borderColor: isCurrent ? set.currentBorder : set.border,
                  },
              pressed && styles.pressed,
            ]
          }}
        >
          <Check
            size={sizes.icon.md}
            color={getCheckColor()}
            strokeWidth={isCompleted ? 3 : 2.4}
          />
        </Pressable>
      </View>

      {hasDetails ||
        (isCurrent && (
          <Pressable
            onPress={openDetails}
            accessibilityRole="button"
            accessibilityLabel={
              hasDetails
                ? COPY.describeEditDetails(label, details.join(", "))
                : COPY.describeAddDetails(label)
            }
            style={({ pressed }) => {
              return [styles.details, pressed && styles.pressed]
            }}
          >
            {hasDetails ? (
              <PencilLine size={sizes.icon.xs} color={colors.text.muted} />
            ) : (
              <NotebookPen size={sizes.icon.xs} color={set.addText} />
            )}

            <Text
              variant="caption"
              color={hasDetails ? colors.text.muted : set.addText}
              numberOfLines={2}
              style={hasDetails ? styles.detailsText : styles.detailsAdd}
            >
              {hasDetails ? details.join(" · ") : COPY.addDetails}
            </Text>
          </Pressable>
        ))}
    </SortableList.Surface>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[0.5],
    marginTop: spacing[1],
    paddingVertical: spacing[1],
    paddingRight: spacing[1],
    borderRadius: ROW_RADIUS,
    borderWidth: ROW_BORDER_WIDTH,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: SET_ROW_GAP,
  },
  label: {
    width: SET_ROW_LABEL_WIDTH,
    height: sizes.minTouch,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 1,
  },
  labelText: {
    fontFamily: fonts.extrabold,
    fontSize: fontSize.md,
  },
  check: {
    width: SET_ROW_CHECK_SIZE,
    height: SET_ROW_CHECK_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  details: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
    minHeight: DETAILS_MIN_HEIGHT,
    paddingLeft: SET_ROW_HANDLE_WIDTH + SET_ROW_LABEL_WIDTH + SET_ROW_GAP * 2,
  },
  detailsText: {
    flex: 1,
  },
  detailsAdd: {
    flex: 1,
    fontFamily: fonts.bold,
  },
})
