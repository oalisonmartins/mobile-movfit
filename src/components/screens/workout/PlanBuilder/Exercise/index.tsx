import { View } from "react-native"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import type { ExerciseDraft } from "@/types/workout-draft"
import { findSetTypeOption } from "@/utils/workouts/sessions/find-set-type-option"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { AddSetButton } from "./AddSetButton"
import { MAX_SETS } from "./constants"
import { Metrics } from "./Metrics"
import { SetRow } from "./SetRow"
import { Summary } from "./Summary"

type Props = {
  exercise: ExerciseDraft
  isFirst: boolean
  isExpanded: boolean
  error?: string
  onToggleExpanded: () => void
  onChange: (patch: Partial<ExerciseDraft>) => void
  onRemove: () => void
  onEditSetType?: (setIndex: number) => void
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
}: Props) => {
  const {
    theme: { colors, motion, spacing },
  } = useUnistyles()
  const setTypeOptions = useSetTypeOptions()

  const labels = getSetLabels(
    exercise.setTypeIds.map(typeId => ({ typeId })),
    setTypeOptions,
  )
  const setsCount = exercise.setTypeIds.length
  const typeLabels = exercise.setTypeIds.map(
    typeId => findSetTypeOption(setTypeOptions, typeId)?.label ?? "",
  )

  const addSet = () =>
    onChange({
      setTypeIds: [
        ...exercise.setTypeIds,
        exercise.setTypeIds.at(-1) ?? DEFAULT_SET_TYPE_ID,
      ],
    })

  const removeSet = (setIndex: number) =>
    onChange({
      setTypeIds: exercise.setTypeIds.filter(
        (_, currentIndex) => currentIndex !== setIndex,
      ),
    })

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
      <Summary
        exercise={exercise}
        labels={labels}
        typeLabels={typeLabels}
        isExpanded={isExpanded}
        onToggleExpanded={onToggleExpanded}
        onRemove={onRemove}
      />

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
          {exercise.setTypeIds.map((typeId, setIndex) => (
            <SetRow
              key={`${typeId}-${String(setIndex)}`}
              typeId={typeId}
              label={labels[setIndex] ?? ""}
              typeLabel={typeLabels[setIndex] ?? ""}
              canRemove={setsCount > 1}
              onEditType={
                onEditSetType ? () => onEditSetType(setIndex) : undefined
              }
              onRemove={() => removeSet(setIndex)}
            />
          ))}

          {setsCount < MAX_SETS ? (
            <AddSetButton exerciseName={exercise.name} onPress={addSet} />
          ) : null}

          <Metrics exercise={exercise} onChange={onChange} />
        </Animated.View>
      ) : null}
    </View>
  )
}
