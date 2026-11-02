import { ChevronDown, Minus, Plus, X } from "lucide-react-native"
import { Fragment } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"
import { SortableList } from "@/components/SortableList"
import { Text } from "@/components/Text"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { useTheme } from "@/contexts/theme"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import type { ExerciseDraft } from "@/types/workout-draft"
import { findSetTypeOption } from "@/utils/workouts/sessions/find-set-type-option"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { getSetTypeColor } from "@/utils/workouts/sessions/get-set-type-color"
import { MetricInput } from "./MetricInput"

const REST_STEP_IN_SECONDS = 15
const MIN_REST_IN_SECONDS = 0
const MAX_REST_IN_SECONDS = 600
const MIN_REPS = 1
const MAX_REPS = 50
const MIN_REPS_IN_RESERVE = 0
const MAX_REPS_IN_RESERVE = 5
const WEIGHT_INCREMENT_STEP_IN_KG = 0.5
const MIN_WEIGHT_INCREMENT_IN_KG = 0.5
const MAX_WEIGHT_INCREMENT_IN_KG = 10
const MAX_SETS = 20
const CODE_WIDTH = 28
const ACTION_SIZE = 32

const ROTATE_TRANSITION = {
  transitionProperty: "transform",
  transitionDuration: "200ms",
} as const

interface ExerciseProps {
  exercise: ExerciseDraft
  isFirst: boolean
  isExpanded: boolean
  error?: string
  onToggleExpanded: () => void
  onChange: (patch: Partial<ExerciseDraft>) => void
  onRemove: () => void
  onEditSetType: (setIndex: number) => void
}

export const Exercise = ({
  exercise,
  isFirst,
  isExpanded,
  error,
  onToggleExpanded,
  onChange,
  onRemove,
  onEditSetType,
}: ExerciseProps) => {
  const { colors, motion, radii, spacing, sizes } = useTheme()
  const setTypeOptions = useSetTypeOptions()

  const sets = exercise.setTypeIds.map(typeId => ({ typeId }))
  const labels = getSetLabels(sets, setTypeOptions)
  const setsCount = exercise.setTypeIds.length
  const setsLabel = setsCount === 1 ? "1 série" : `${setsCount} séries`
  const restLabel = `${exercise.rest || "0"} s de descanso`
  const repsLabel = `${exercise.minReps}–${exercise.maxReps} reps`
  const typeLabels = exercise.setTypeIds.map(typeId => findSetTypeOption(setTypeOptions, typeId)?.label ?? "")

  const addSet = () =>
    onChange({ setTypeIds: [...exercise.setTypeIds, exercise.setTypeIds.at(-1) ?? DEFAULT_SET_TYPE_ID] })

  const removeSet = (setIndex: number) =>
    onChange({ setTypeIds: exercise.setTypeIds.filter((_, currentIndex) => currentIndex !== setIndex) })

  return (
    <View
      style={{
        gap: spacing[3],
        paddingVertical: spacing[3.5],
        borderTopWidth: isFirst ? 0 : 1,
        borderTopColor: colors.surface.divider,
        backgroundColor: colors.panel.background,
      }}
    >
      <View style={[styles.row, { gap: spacing[2] }]}>
        <SortableList.Handle accessibilityLabel={`Reordenar ${exercise.name}`} />

        <Pressable
          onPress={onToggleExpanded}
          accessibilityRole="button"
          accessibilityLabel={`${exercise.name}, ${setsLabel}: ${typeLabels.join(", ")}. ${repsLabel}, ${restLabel}`}
          accessibilityState={{ expanded: isExpanded }}
          accessibilityHint={isExpanded ? "Toque para recolher as séries" : "Toque para editar as séries"}
          style={({ pressed }) => [styles.row, styles.flex, { gap: spacing[2], opacity: pressed ? 0.7 : 1 }]}
        >
          <View style={[styles.flex, { gap: spacing[0.5] }]}>
            <Text variant="bodyStrong" numberOfLines={2}>
              {exercise.name}
            </Text>
            <Text variant="caption" tone="muted" numberOfLines={1}>
              {labels.map((label, setIndex) => (
                <Fragment key={`${label}-${String(setIndex)}`}>
                  {setIndex > 0 ? " " : null}
                  <Text variant="captionStrong" color={getSetTypeColor(colors, exercise.setTypeIds[setIndex] ?? "")}>
                    {label}
                  </Text>
                </Fragment>
              ))}
              {`  ·  ${repsLabel}  ·  ${exercise.rest || "0"} s`}
            </Text>
          </View>

          <Animated.View style={[{ transform: [{ rotate: isExpanded ? "180deg" : "0deg" }] }, ROTATE_TRANSITION]}>
            <ChevronDown size={sizes.icon.md} color={colors.text.muted} />
          </Animated.View>
        </Pressable>

        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Remover ${exercise.name}`}
          hitSlop={spacing[1.5]}
          style={({ pressed }) => [
            styles.action,
            { borderRadius: radii.full, backgroundColor: pressed ? colors.panel.link.pressed : "transparent" },
          ]}
        >
          <X size={sizes.icon.sm} color={colors.text.muted} />
        </Pressable>
      </View>

      {error ? (
        <Text variant="caption" tone="danger">
          {error}
        </Text>
      ) : null}

      {isExpanded ? (
        <Animated.View
          entering={FadeIn.duration(motion.base)}
          exiting={FadeOut.duration(motion.fast)}
          style={{ gap: spacing[2] }}
        >
          {exercise.setTypeIds.map((typeId, setIndex) => {
            const label = labels[setIndex] ?? ""
            const typeLabel = typeLabels[setIndex] ?? ""

            return (
              <View key={`${typeId}-${String(setIndex)}`} style={[styles.row, { gap: spacing[2] }]}>
                <Pressable
                  onPress={() => onEditSetType(setIndex)}
                  accessibilityRole="button"
                  accessibilityLabel={`Série ${label}, tipo ${typeLabel}. Alterar tipo`}
                  style={({ pressed }) => [
                    styles.row,
                    styles.flex,
                    {
                      gap: spacing[2],
                      minHeight: sizes.minTouch,
                      paddingHorizontal: spacing[2],
                      borderRadius: radii.control,
                      backgroundColor: pressed ? colors.panel.link.pressed : colors.input.backgroundSubtle,
                    },
                  ]}
                >
                  <Text variant="bodyStrong" color={getSetTypeColor(colors, typeId)} style={styles.code}>
                    {label}
                  </Text>
                  <Text variant="body" numberOfLines={1} style={styles.flex}>
                    {typeLabel}
                  </Text>
                  <ChevronDown size={sizes.icon.sm} color={colors.text.muted} />
                </Pressable>

                {setsCount > 1 ? (
                  <Pressable
                    onPress={() => removeSet(setIndex)}
                    accessibilityRole="button"
                    accessibilityLabel={`Remover série ${label}`}
                    hitSlop={spacing[1.5]}
                    style={({ pressed }) => [
                      styles.action,
                      {
                        borderRadius: radii.full,
                        backgroundColor: pressed ? colors.panel.link.pressed : "transparent",
                      },
                    ]}
                  >
                    <Minus size={sizes.icon.sm} color={colors.text.muted} />
                  </Pressable>
                ) : (
                  <View style={styles.action} />
                )}
              </View>
            )
          })}

          {setsCount < MAX_SETS ? (
            <View style={[styles.row, { gap: spacing[2] }]}>
              <Pressable
                onPress={addSet}
                accessibilityRole="button"
                accessibilityLabel={`Adicionar série em ${exercise.name}`}
                style={({ pressed }) => [
                  styles.row,
                  styles.flex,
                  {
                    gap: spacing[2],
                    minHeight: sizes.minTouch,
                    paddingHorizontal: spacing[2],
                    borderRadius: radii.control,
                    backgroundColor: pressed ? colors.panel.link.pressed : "transparent",
                  },
                ]}
              >
                <View style={[styles.code, styles.centered]}>
                  <Plus size={sizes.icon.sm} color={colors.addButton.text} strokeWidth={2.4} />
                </View>
                <Text variant="label" color={colors.addButton.text}>
                  Adicionar série
                </Text>
              </Pressable>
              <View style={styles.action} />
            </View>
          ) : null}

          <View style={{ gap: spacing[3], paddingTop: spacing[1] }}>
            <View style={[styles.row, { gap: spacing[3] }]}>
              <MetricInput
                label="Repetições mín."
                value={exercise.minReps}
                step={1}
                min={MIN_REPS}
                max={MAX_REPS}
                accessibilityLabel={`mínimo de repetições de ${exercise.name}`}
                onChangeText={minReps => onChange({ minReps })}
              />
              <MetricInput
                label="Repetições máx."
                value={exercise.maxReps}
                step={1}
                min={MIN_REPS}
                max={MAX_REPS}
                accessibilityLabel={`máximo de repetições de ${exercise.name}`}
                onChangeText={maxReps => onChange({ maxReps })}
              />
            </View>

            <View style={[styles.row, { gap: spacing[3] }]}>
              <MetricInput
                label="RIR alvo"
                value={exercise.repsInReserve}
                step={1}
                min={MIN_REPS_IN_RESERVE}
                max={MAX_REPS_IN_RESERVE}
                accessibilityLabel={`repetições em reserva de ${exercise.name}`}
                onChangeText={repsInReserve => onChange({ repsInReserve })}
              />
              <MetricInput
                label={exercise.isBodyweight ? "Aumento de lastro" : "Aumento de carga"}
                value={exercise.weightIncrement}
                unit="kg"
                step={WEIGHT_INCREMENT_STEP_IN_KG}
                min={MIN_WEIGHT_INCREMENT_IN_KG}
                max={MAX_WEIGHT_INCREMENT_IN_KG}
                fractionDigits={1}
                accessibilityLabel={`aumento de carga em quilos de ${exercise.name}`}
                onChangeText={weightIncrement => onChange({ weightIncrement })}
              />
            </View>

            <View style={styles.row}>
              <MetricInput
                label="Descanso entre séries"
                value={exercise.rest}
                unit="s"
                step={REST_STEP_IN_SECONDS}
                min={MIN_REST_IN_SECONDS}
                max={MAX_REST_IN_SECONDS}
                accessibilityLabel={`descanso em segundos de ${exercise.name}`}
                onChangeText={rest => onChange({ rest })}
              />
            </View>
          </View>
        </Animated.View>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  flex: {
    flex: 1,
  },
  code: {
    width: CODE_WIDTH,
    textAlign: "center",
  },
  centered: {
    alignItems: "center",
  },
  action: {
    width: ACTION_SIZE,
    height: ACTION_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})
