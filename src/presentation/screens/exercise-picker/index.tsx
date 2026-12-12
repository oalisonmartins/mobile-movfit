import { SearchX, X } from "lucide-react-native"
import { ScrollView, StyleSheet } from "react-native"
import { spacing } from "@/constants/theme"
import { PickerList } from "@/presentation/components/screens/exercise-picker/picker-list"
import { Button } from "@/presentation/components/shared/button"
import { ChoiceChip } from "@/presentation/components/shared/choice-chip"
import { EmptyState } from "@/presentation/components/shared/feedback"
import {
  BackHeader,
  Screen,
  StickyFooter,
} from "@/presentation/components/shared/layout"
import { SearchField } from "@/presentation/components/shared/search-field"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import type { ExercisePickerState } from "@/presentation/hooks/screens/use-exercise-picker"

const { picker: COPY } = WORKOUT_PLAN_EDITOR_COPY

type Props = ExercisePickerState

export const ExercisePickerScreen = ({
  onClose,
  search,
  muscleFilters,
  resultsTitle,
  isFetching,
  errorMessage,
  hasNoResults,
  results,
  submit,
}: Props) => (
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
      {muscleFilters.map(({ key, ...filter }) => (
        <ChoiceChip key={key} {...filter} />
      ))}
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
        {results.map(({ key, ...exercise }, exerciseIndex) => (
          <PickerList.Row
            key={key}
            isFirst={exerciseIndex === 0}
            inPlanLabel={COPY.inPlan}
            {...exercise}
          />
        ))}
      </PickerList.Root>
    )}
  </Screen>
)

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
