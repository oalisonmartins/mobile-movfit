import { Plus } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { DayExercises } from "@/components/screens/workout-plan-day/day-exercises"
import { Button } from "@/components/shared/button"
import { ErrorState } from "@/components/shared/feedback"
import { Input } from "@/components/shared/input"
import { BackHeader, Screen, StickyFooter } from "@/components/shared/layout"
import { SegmentedControl } from "@/components/shared/segmented-control"
import { Text } from "@/components/shared/text"
import { spacing } from "@/constants/theme"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/copies/screens/workout-plan-editor"
import type { WorkoutPlanDayState } from "@/hooks/screens/use-workout-plan-day"

const { day: COPY } = WORKOUT_PLAN_EDITOR_COPY

type Props = WorkoutPlanDayState

export const WorkoutPlanDayScreen = ({
  errorMessage,
  title,
  onBack,
  isRest,
  name,
  type,
  summary,
  exercises,
  onReorder,
  onAddExercise,
}: Props) => {
  const renderContent = () => {
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={onBack} />

    return (
      <>
        {isRest ? null : (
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
                {exercises.map(({ key, ...exercise }) => (
                  <DayExercises.Row key={key} {...exercise} />
                ))}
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
          errorMessage ? undefined : (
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    gap: spacing[4],
  },
  section: {
    gap: spacing[2.5],
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing[1],
  },
  padded: {
    paddingHorizontal: spacing[1],
  },
  done: {
    flex: 1,
  },
})
