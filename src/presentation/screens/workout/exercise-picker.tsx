import { SearchX, X } from "lucide-react-native"
import { ScrollView, StyleSheet } from "react-native"
import { PickerList } from "@/presentation/components/screens/exercise-picker/picker-list"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import type { UseExercisePickerReturn } from "@/presentation/hooks/screens/workout/use-exercise-picker"
import { Button } from "@/shared/components/button"
import { ChoiceChip } from "@/shared/components/choice-chip"
import { EmptyState } from "@/shared/components/feedback"
import { BackHeader, Screen, StickyFooter } from "@/shared/components/layout"
import { SearchField } from "@/shared/components/search-field"
import { spacing } from "@/shared/theme"

const { picker: COPY } = WORKOUT_PLAN_EDITOR_COPY

interface ExercisePickerScreenProps extends UseExercisePickerReturn {}

export function ExercisePickerScreen({
  onClose,
  search,
  muscleFilters,
  resultsTitle,
  isFetching,
  errorMessage,
  hasNoResults,
  results,
  submit,
}: ExercisePickerScreenProps) {
  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      header={
        <BackHeader
          title={COPY.title}
          backIcon={X}
          backLabel={COPY.close}
          onBack={onClose}
        />
      }
      footer={
        <StickyFooter>
          <Button
            label={submit.label}
            size="lg"
            isDisabled={submit.isDisabled}
            style={styles.submit}
            onPress={submit.onPress}
          />
        </StickyFooter>
      }
    >
      <SearchField
        {...search}
        placeholder={COPY.searchPlaceholder}
        accessibilityLabel={COPY.searchLabel}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        accessibilityRole="radiogroup"
        accessibilityLabel={COPY.filterLabel}
        contentContainerStyle={styles.chips}
        style={styles.chipsScroll}
      >
        {muscleFilters.map(({ key, ...filter }) => {
          return <ChoiceChip key={key} {...filter} />
        })}
      </ScrollView>
      {hasNoResults ? (
        <EmptyState
          variant="inline"
          icon={SearchX}
          title={errorMessage ?? COPY.noResults}
          description={errorMessage ? undefined : COPY.noResultsHint}
        />
      ) : (
        <PickerList.Root title={resultsTitle} isFetching={isFetching}>
          {results.map(({ key, ...exercise }, exerciseIndex) => {
            return (
              <PickerList.Row
                key={key}
                isFirst={exerciseIndex === 0}
                inPlanLabel={COPY.inPlan}
                {...exercise}
              />
            )
          })}
        </PickerList.Root>
      )}
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[3.5],
  },
  chipsScroll: {
    flexGrow: 0,
    marginHorizontal: -spacing[4],
  },
  chips: {
    gap: spacing[2],
    paddingHorizontal: spacing[4],
  },
  submit: {
    flex: 1,
  },
})
