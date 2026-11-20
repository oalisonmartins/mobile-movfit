import { SearchX } from "lucide-react-native"
import { useEffect, useState } from "react"
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  View,
} from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/components/common/BottomSheet"
import { ChoiceChip } from "@/components/common/ChoiceChip"
import { EmptyState } from "@/components/common/Feedback"
import { SearchField } from "@/components/common/SearchField"
import { Text } from "@/components/common/Text"
import { MUSCLE_LABELS } from "@/constants/labels"
import { EMPHASIZED_MUSCLES, type EmphasizedMuscle } from "@/enums/workout"
import { useExerciseSearch } from "@/hooks/queries/exercise/use-exercise-search"
import { useDebouncedValue } from "@/hooks/use-debounced-value"
import type { Exercise } from "@/types/exercise"
import { ExerciseTile } from "./ExerciseTile"

const LIST_HEIGHT = 420

type Props = {
  visible: boolean
  selectedIds: string[]
  onClose: () => void
  onSelect: (exercise: Exercise) => void
}

const describeResults = (
  term: string,
  muscle: EmphasizedMuscle | undefined,
) => {
  if (term) return `Resultados para “${term}”`
  if (muscle) return `Exercícios de ${MUSCLE_LABELS[muscle].toLowerCase()}`

  return "Exercícios populares"
}

export const ExerciseSheet = ({
  visible,
  selectedIds,
  onClose,
  onSelect,
}: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const [term, setTerm] = useState("")
  const [muscle, setMuscle] = useState<EmphasizedMuscle>()
  const debouncedTerm = useDebouncedValue(term.trim())
  const search = useExerciseSearch({ term: debouncedTerm, muscle })
  const results = search.data ?? []
  const selectedCount = selectedIds.length

  useEffect(() => {
    if (visible) return

    setTerm("")
    setMuscle(undefined)
  }, [visible])

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Adicionar exercício"
      description={
        selectedCount > 0
          ? `${selectedCount} ${selectedCount === 1 ? "exercício" : "exercícios"} neste dia · toque para adicionar mais`
          : "Busque por nome ou filtre pelo músculo"
      }
      scroll={false}
    >
      <SearchField
        value={term}
        placeholder="Supino, agachamento, remada…"
        accessibilityLabel="Buscar exercício"
        onChangeText={setTerm}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        accessibilityRole="radiogroup"
        accessibilityLabel="Filtrar por músculo"
        contentContainerStyle={{ gap: spacing[1.5] }}
        style={styles.chips}
      >
        <ChoiceChip
          label="Todos"
          isSelected={!muscle}
          onPress={() => setMuscle(undefined)}
        />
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
        data={results}
        keyExtractor={exercise => exercise.id}
        style={styles.list}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ItemSeparatorComponent={() => <View style={{ height: spacing[2] }} />}
        ListHeaderComponent={
          <View
            style={[
              styles.header,
              { gap: spacing[2], marginBottom: spacing[2] },
            ]}
          >
            <Text variant="overline" tone="muted" style={styles.grow}>
              {describeResults(debouncedTerm, muscle)}
            </Text>
            {search.isFetching ? (
              <ActivityIndicator
                size="small"
                color={colors.status.activityIndicator}
              />
            ) : results.length > 0 ? (
              <Text variant="caption" tone="muted">
                {results.length}
              </Text>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          search.isPending ? undefined : (
            <EmptyState
              variant="inline"
              icon={SearchX}
              title={
                search.isError
                  ? search.error.message
                  : "Nenhum exercício encontrado. Tente outro termo."
              }
            />
          )
        }
        renderItem={({ item }) => (
          <ExerciseTile
            exercise={item}
            isSelected={selectedIds.includes(item.id)}
            onPress={() => onSelect(item)}
          />
        )}
      />
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  chips: {
    flexGrow: 0,
  },
  list: {
    height: LIST_HEIGHT,
    flexShrink: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  grow: {
    flex: 1,
  },
})
