import * as Haptics from "expo-haptics"
import {
  Check,
  ChevronDown,
  MessageSquarePlus,
  PencilLine,
} from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import type { UnitSystem } from "@/enums/profile"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useWorkoutSessionStore } from "@/stores/workout"
import type { WorkoutSessionSet } from "@/types/workout-session"
import { fromKilograms } from "@/utils/units/from-kilograms"
import { toKilograms } from "@/utils/units/to-kilograms"
import { findSetTypeOption } from "@/utils/workouts/sessions/find-set-type-option"
import { getSetTypeColor } from "@/utils/workouts/sessions/get-set-type-color"
import { useWorkoutSession } from "./context"
import { SetInput } from "./SetInput"

export const SET_ROW_HANDLE_WIDTH = 32
export const SET_ROW_LABEL_WIDTH = 44
export const SET_ROW_CHECK_SIZE = 40

type Props = {
  workoutSet: WorkoutSessionSet
  setIndex: number
  label: string
}

const toDisplayWeight = (weightInKg: number | null, unitSystem: UnitSystem) =>
  weightInKg === null ? null : fromKilograms(weightInKg, unitSystem)

const formatPlaceholder = (value: number | null | undefined) =>
  value === null || value === undefined ? "—" : String(value).replace(".", ",")

export const SetRow = ({ workoutSet, setIndex, label }: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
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
  const updateSet = useWorkoutSessionStore(state => state.updateSet)
  const { unitSystem, units } = useUnitSystem()
  const startRest = useWorkoutSessionStore(state => state.startRest)
  const dismissRestPrompt = useWorkoutSessionStore(
    state => state.dismissRestPrompt,
  )

  const run = colors.workout.run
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
  ].filter(detail => detail !== null)
  const hasDetails = details.length > 0
  const canAddDetails = isCompleted || isCurrent
  const canChangeType = !workoutSet.isPlanned

  const toggleCompleted = () => {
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
      toast.error("Informe as repetições da série")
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

  const openDetails = () =>
    openSetEditor({ setId: workoutSet.id, mode: "details" })

  return (
    <View
      style={{
        gap: spacing[1],
        marginBottom: spacing[1.5],
        paddingVertical: spacing[1.5],
        paddingRight: spacing[1.5],
        borderRadius: radii.field,
        borderWidth: 1.5,
        borderColor: isCurrent ? run.set.currentBorder : "transparent",
        backgroundColor: isCompleted
          ? run.setDone.background
          : colors.panel.background,
      }}
    >
      <View style={[styles.row, { gap: spacing[1.5] }]}>
        <SortableList.Handle accessibilityLabel={`Reordenar série ${label}`} />

        {canChangeType ? (
          <Pressable
            onPress={() =>
              openSetEditor({ setId: workoutSet.id, mode: "type" })
            }
            accessibilityRole="button"
            accessibilityLabel={`Série ${label}, tipo ${option?.label ?? ""}. Alterar tipo`}
            hitSlop={spacing[1]}
            style={({ pressed }) => [
              styles.label,
              {
                width: SET_ROW_LABEL_WIDTH,
                gap: spacing[0.5],
                borderRadius: radii.control,
                backgroundColor: pressed
                  ? colors.panel.link.pressed
                  : "transparent",
              },
            ]}
          >
            <Text variant="bodyStrong" color={typeColor}>
              {label}
            </Text>
            <ChevronDown
              size={sizes.icon.xs - 2}
              color={typeColor}
              strokeWidth={2.6}
            />
          </Pressable>
        ) : (
          <View
            accessible
            accessibilityLabel={`Série ${label}, tipo ${option?.label ?? ""}`}
            style={[styles.label, { width: SET_ROW_LABEL_WIDTH }]}
          >
            <Text variant="bodyStrong" color={typeColor}>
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
          isDisabled={isCompleted}
          accessibilityLabel={`Carga da série ${label} em ${units.weight}`}
          onCommit={weight =>
            updateSet({
              exerciseIndex,
              setId: workoutSet.id,
              patch: {
                weightInKg:
                  weight === null ? null : toKilograms(weight, unitSystem),
              },
            })
          }
        />

        <SetInput
          value={workoutSet.reps}
          placeholder={formatPlaceholder(suggestedReps)}
          isDisabled={isCompleted}
          accessibilityLabel={`Repetições da série ${label}`}
          onCommit={reps =>
            updateSet({ exerciseIndex, setId: workoutSet.id, patch: { reps } })
          }
        />

        <Pressable
          onPress={toggleCompleted}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: isCompleted }}
          accessibilityLabel={`Concluir série ${label}`}
          style={({ pressed }) => [
            styles.check,
            {
              width: SET_ROW_CHECK_SIZE,
              height: SET_ROW_CHECK_SIZE,
              borderRadius: radii.control,
              borderWidth: isCompleted ? 0 : 1.5,
              borderColor: isCurrent ? run.set.currentBorder : run.set.border,
              backgroundColor: isCompleted
                ? run.setDone.checkBackground
                : "transparent",
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Check
            size={sizes.icon.md}
            color={
              isCompleted
                ? run.setDone.check
                : isCurrent
                  ? run.set.currentBorder
                  : run.set.check
            }
            strokeWidth={isCompleted ? 3 : 2.4}
          />
        </Pressable>
      </View>

      {hasDetails || canAddDetails ? (
        <Pressable
          onPress={openDetails}
          accessibilityRole="button"
          accessibilityLabel={
            hasDetails
              ? `Editar RIR e nota da série ${label}: ${details.join(", ")}`
              : `Adicionar RIR ou nota na série ${label}`
          }
          hitSlop={spacing[1]}
          style={({ pressed }) => [
            styles.row,
            {
              gap: spacing[1],
              paddingLeft: SET_ROW_HANDLE_WIDTH + spacing[1.5] + spacing[2],
              opacity: pressed ? 0.6 : 1,
            },
          ]}
        >
          {hasDetails ? (
            <PencilLine size={sizes.icon.xs} color={colors.text.muted} />
          ) : (
            <MessageSquarePlus
              size={sizes.icon.xs}
              color={colors.addButton.text}
            />
          )}
          <Text
            variant="caption"
            color={hasDetails ? colors.text.muted : colors.addButton.text}
            numberOfLines={2}
            style={styles.detailsText}
          >
            {hasDetails ? details.join(" · ") : "Adicionar RIR ou nota"}
          </Text>
        </Pressable>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    height: SET_ROW_CHECK_SIZE,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  check: {
    alignItems: "center",
    justifyContent: "center",
  },
  detailsText: {
    flex: 1,
  },
})
