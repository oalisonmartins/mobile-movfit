import { Plus } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { DayExercises } from "@/presentation/components/screens/workout-plan-day/day-exercises"
import { ExerciseSuggestions } from "@/presentation/components/screens/workout-plan-day/exercise-suggestions"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import type { UseWorkoutPlanDayReturn } from "@/presentation/hooks/screens/workout/use-workout-plan-day"
import { Button } from "@/shared/components/button"
import { ErrorState } from "@/shared/components/feedback"
import { Input } from "@/shared/components/input"
import { BackHeader, Screen, StickyFooter } from "@/shared/components/layout"
import { SegmentedControl } from "@/shared/components/segmented-control"
import { Text } from "@/shared/components/text"

const { day: COPY } = WORKOUT_PLAN_EDITOR_COPY

interface WorkoutPlanDayScreenProps extends UseWorkoutPlanDayReturn {}

export function WorkoutPlanDayScreen({
  errorMessage,
  title,
  onBack,
  isRest,
  name,
  type,
  summary,
  exercises,
  suggestions,
  onReorder,
  onAddExercise,
}: WorkoutPlanDayScreenProps) {
  function renderContent() {
    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={onBack} />
    }

    return (
      <>
        {!isRest && (
          <Input
            label={COPY.nameLabel}
            placeholder={COPY.namePlaceholder}
            {...name}
          />
        )}

        <SegmentedControl
          options={type.options}
          value={type.value}
          onChange={type.onChange}
          accessibilityLabel={COPY.typeLabel}
        />

        {isRest ? (
          <Text variant="sm" tone="muted" style={styles.padded}>
            {COPY.restDescription}
          </Text>
        ) : (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text variant="label" tone="secondary">
                {COPY.exercises}
              </Text>
              <Text variant="caption" tone="muted">
                {summary}
              </Text>
            </View>

            {exercises.length > 0 ? (
              <DayExercises.Root onReorder={onReorder}>
                {exercises.map(({ key, ...exercise }) => {
                  return <DayExercises.Row key={key} {...exercise} />
                })}
              </DayExercises.Root>
            ) : (
              <Text variant="sm" tone="muted" style={styles.padded}>
                {COPY.noExercises}
              </Text>
            )}

            <Button
              label={COPY.addExercise}
              icon={Plus}
              variant="outline"
              size="lg"
              isFullWidth
              onPress={onAddExercise}
            />

            {suggestions.items.length > 0 && (
              <ExerciseSuggestions.Root
                title={suggestions.title}
                description={suggestions.description}
              >
                {suggestions.items.map(({ key, ...suggestion }) => {
                  return <ExerciseSuggestions.Row key={key} {...suggestion} />
                })}
              </ExerciseSuggestions.Root>
            )}
          </View>
        )}
      </>
    )
  }

  return (
    <View style={styles.container}>
      <Screen
        hasDock={false}
        contentStyle={styles.content}
        header={
          <BackHeader title={title} onBack={onBack} backLabel={COPY.back} />
        }
        footer={
          !errorMessage && (
            <StickyFooter>
              <Button
                label={COPY.done}
                size="lg"
                style={styles.done}
                onPress={onBack}
              />
            </StickyFooter>
          )
        }
      >
        {renderContent()}
      </Screen>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flex: 1,
    },
    content: {
      gap: theme.spacing[4],
    },
    section: {
      gap: theme.spacing[2.5],
    },
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: theme.spacing[1],
    },
    padded: {
      paddingHorizontal: theme.spacing[1],
    },
    done: {
      flex: 1,
    },
  }
})
