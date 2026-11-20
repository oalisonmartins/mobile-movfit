import { Check } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { AddButton } from "@/components/common/AddButton"
import { SortableList } from "@/components/common/SortableList"
import { Text } from "@/components/common/Text"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useWorkoutSessionStore } from "@/stores/workout"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "./context"
import {
  SET_ROW_CHECK_SIZE,
  SET_ROW_HANDLE_WIDTH,
  SET_ROW_LABEL_WIDTH,
  SetRow,
} from "./SetRow"

export const SetTable = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const { exercise, exerciseIndex, setTypeOptions } = useWorkoutSession()
  const { units } = useUnitSystem()
  const addSet = useWorkoutSessionStore(state => state.addSet)
  const moveSet = useWorkoutSessionStore(state => state.moveSet)

  const labels = getSetLabels(exercise.sets, setTypeOptions)

  return (
    <View style={{ gap: spacing[2] }}>
      <View
        importantForAccessibility="no-hide-descendants"
        style={[
          styles.header,
          { gap: spacing[1.5], paddingRight: spacing[1.5] },
        ]}
      >
        <View style={{ width: SET_ROW_HANDLE_WIDTH }} />
        <Text
          variant="micro"
          tone="muted"
          style={[styles.centered, { width: SET_ROW_LABEL_WIDTH }]}
        >
          Série
        </Text>
        <Text
          variant="micro"
          tone="muted"
          style={[styles.centered, styles.flex]}
        >
          {exercise.isBodyweight ? `+${units.weight}` : units.weight}
        </Text>
        <Text
          variant="micro"
          tone="muted"
          style={[styles.centered, styles.flex]}
        >
          Reps
        </Text>
        <View style={[styles.centered, { width: SET_ROW_CHECK_SIZE }]}>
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

      <AddButton
        label="Adicionar série"
        onPress={() => addSet(exerciseIndex)}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  centered: {
    textAlign: "center",
    alignItems: "center",
  },
  flex: {
    flex: 1,
  },
})
