import { Check, Dumbbell, Plus, Search, SearchX } from "lucide-react-native"
import { useEffect, useState } from "react"
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet, View } from "react-native"
import { BottomSheet } from "@/components/BottomSheet"
import { EmptyState } from "@/components/Feedback"
import { Input } from "@/components/Input"
import { Text } from "@/components/Text"
import { MUSCLE_LABELS } from "@/constants/labels"
import { useTheme } from "@/contexts/theme"
import { EMPHASIZED_MUSCLES, type EmphasizedMuscle } from "@/enums/workout"
import { useExerciseSearch } from "@/hooks/queries/exercise/use-exercise-search"
import { useDebouncedValue } from "@/hooks/use-debounced-value"
import type { Exercise } from "@/types/exercise"
import { ChoiceChip } from "../ChoiceChip"

const LIST_MAX_HEIGHT = 380
const ICON_BOX_SIZE = 40

interface ExerciseSheetProps {
  visible: boolean
  selectedIds: string[]
  onClose: () => void
  onSelect: (exercise: Exercise) => void
}

export const ExerciseSheet = ({ visible, selectedIds, onClose, onSelect }: ExerciseSheetProps) => {
  const { colors, spacing } = useTheme()
  const [term, setTerm] = useState("")
  const [muscle, setMuscle] = useState<EmphasizedMuscle>()
  const debouncedTerm = useDebouncedValue(term.trim())
  const search = useExerciseSearch({ term: debouncedTerm, muscle })

  useEffect(() => {
    if (visible) {
      return
    }

    setTerm("")
    setMuscle(undefined)
  }, [visible])

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Adicionar exercício"
      description="Busque por nome ou filtre pelo músculo"
      scroll={false}
    >
      <Input
        subtle
        icon={Search}
        placeholder="Buscar exercício (ex.: supino)"
        value={term}
        onChangeText={setTerm}
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel="Buscar exercício"
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ gap: spacing[1.5] }}
      >
        <ChoiceChip label="Todos" isSelected={!muscle} onPress={() => setMuscle(undefined)} />
        {EMPHASIZED_MUSCLES.map(item => (
          <ChoiceChip
            key={item}
            label={MUSCLE_LABELS[item]}
            isSelected={muscle === item}
            onPress={() => setMuscle(item)}
          />
        ))}
      </ScrollView>

      <FlatList
        data={search.data ?? []}
        keyExtractor={exercise => exercise.id}
        style={{ maxHeight: LIST_MAX_HEIGHT }}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          search.isFetching ? (
            <ActivityIndicator color={colors.status.activityIndicator} style={{ marginVertical: spacing[2] }} />
          ) : undefined
        }
        ListEmptyComponent={
          search.isPending ? undefined : (
            <EmptyState
              variant="inline"
              icon={SearchX}
              title={search.isError ? search.error.message : "Nenhum exercício encontrado. Tente outro termo."}
            />
          )
        }
        renderItem={({ item }) => (
          <ExerciseOption exercise={item} isSelected={selectedIds.includes(item.id)} onPress={() => onSelect(item)} />
        )}
      />
    </BottomSheet>
  )
}

interface ExerciseOptionProps {
  exercise: Exercise
  isSelected: boolean
  onPress: () => void
}

const ExerciseOption = ({ exercise, isSelected, onPress }: ExerciseOptionProps) => {
  const { colors, radii, spacing, sizes } = useTheme()
  const tone = colors.workout.today
  const details = [
    exercise.primaryMuscle ? MUSCLE_LABELS[exercise.primaryMuscle] : null,
    exercise.isBodyweight ? "Peso corporal" : null,
  ].filter(detail => detail !== null)

  return (
    <Pressable
      onPress={onPress}
      disabled={isSelected}
      accessibilityRole="button"
      accessibilityState={{ disabled: isSelected }}
      accessibilityLabel={`${exercise.name}${isSelected ? ", já adicionado" : ""}`}
      style={({ pressed }) => [
        styles.option,
        {
          gap: spacing[3],
          paddingVertical: spacing[2.5],
          borderBottomColor: colors.surface.divider,
          opacity: isSelected ? 0.5 : pressed ? 0.7 : 1,
        },
      ]}
    >
      <View style={[styles.iconBox, { borderRadius: radii.lg, backgroundColor: tone.background }]}>
        <Dumbbell size={sizes.icon.md} color={tone.icon} />
      </View>

      <View style={styles.texts}>
        <Text variant="bodyStrong" numberOfLines={2}>
          {exercise.name}
        </Text>
        {details.length > 0 && (
          <Text variant="caption" tone="muted">
            {details.join(" · ")}
          </Text>
        )}
      </View>

      {isSelected ? (
        <Check size={sizes.icon.md} color={colors.text.muted} />
      ) : (
        <Plus size={sizes.icon.md} color={colors.text.brand} />
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  option: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
  },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
    gap: 2,
  },
})
