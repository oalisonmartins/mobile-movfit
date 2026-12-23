import { BookOpen, X } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { WorkoutGuide } from "@/presentation/components/screens/workout/workout-guide"
import { WorkoutList } from "@/presentation/components/screens/workout-plan-editor/workout-list"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import type { UseWorkoutPlanEditorReturn } from "@/presentation/hooks/screens/workout/use-workout-plan-editor"
import { ConfirmSheet } from "@/shared/components/bottom-sheet/confirm-sheet"
import { Button, IconButton } from "@/shared/components/button"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { Input } from "@/shared/components/input"
import { BackHeader, Screen, StickyFooter } from "@/shared/components/layout"
import { SegmentedControl } from "@/shared/components/segmented-control"
import { Text } from "@/shared/components/text"
import { WeekDayPicker } from "@/shared/components/week-day-picker"

interface WorkoutPlanEditorScreenProps extends UseWorkoutPlanEditorReturn {}

export function WorkoutPlanEditorScreen({
  title,
  isPending,
  errorMessage,
  refresh,
  onCancel,
  onOpenGuide,
  name,
  days,
  workouts,
  mode,
  submitLabel,
  isSubmitting,
  onSubmit,
  guideSheet,
  discardSheet,
}: WorkoutPlanEditorScreenProps) {
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  function renderContent() {
    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={refresh} />
    }

    if (isPending) {
      return <ScreenSkeleton cards={3} />
    }

    return (
      <>
        <Input
          label={WORKOUT_PLAN_EDITOR_COPY.nameLabel}
          placeholder={WORKOUT_PLAN_EDITOR_COPY.namePlaceholder}
          {...name}
        />

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="label" tone="secondary">
              {WORKOUT_PLAN_EDITOR_COPY.days}
            </Text>
            <Text variant="caption" tone="muted">
              {days.hint}
            </Text>
          </View>

          <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
            <WeekDayPicker
              selectedWeekDays={days.selectedWeekDays}
              onToggle={days.onToggle}
              accessibilityLabel={WORKOUT_PLAN_EDITOR_COPY.daysLabel}
            />
          </View>

          {Boolean(days.error) && (
            <Text variant="caption" tone="danger">
              {days.error}
            </Text>
          )}
        </View>

        <View style={styles.section}>
          <Text variant="label" tone="secondary" style={styles.sectionTitle}>
            {WORKOUT_PLAN_EDITOR_COPY.workouts}
          </Text>
          {workouts.length > 0 ? (
            <WorkoutList.Root>
              {workouts.map(({ key, ...workout }, workoutIndex) => {
                return (
                  <WorkoutList.Row
                    key={key}
                    {...workout}
                    isFirst={workoutIndex === 0}
                  />
                )
              })}
            </WorkoutList.Root>
          ) : (
            <Text variant="sm" tone="muted" style={styles.sectionTitle}>
              {WORKOUT_PLAN_EDITOR_COPY.noWorkouts}
            </Text>
          )}
        </View>

        <View style={styles.section}>
          <Text variant="label" tone="secondary" style={styles.sectionTitle}>
            {WORKOUT_PLAN_EDITOR_COPY.mode}
          </Text>
          <SegmentedControl
            options={mode.options}
            value={mode.value}
            onChange={mode.onChange}
            accessibilityLabel={WORKOUT_PLAN_EDITOR_COPY.modeLabel}
          />
          <Text variant="caption" tone="muted" style={styles.sectionTitle}>
            {mode.hint}
          </Text>
        </View>
      </>
    )
  }

  return (
    <View style={styles.container}>
      <Screen
        hasDock={false}
        contentStyle={styles.content}
        header={
          <BackHeader
            title={title}
            backIcon={X}
            backLabel={WORKOUT_PLAN_EDITOR_COPY.cancel}
            onBack={onCancel}
            right={
              <IconButton
                icon={BookOpen}
                tone="ghost"
                iconSize={sizes.icon.lg}
                iconColor={colors.text.secondary}
                accessibilityLabel={WORKOUT_PLAN_EDITOR_COPY.guide}
                onPress={onOpenGuide}
              />
            }
          />
        }
        footer={
          (!isPending || !errorMessage) && (
            <StickyFooter>
              <Button
                label={submitLabel}
                size="lg"
                isLoading={isSubmitting}
                style={styles.submit}
                onPress={onSubmit}
              />
            </StickyFooter>
          )
        }
      >
        {renderContent()}
      </Screen>

      <WorkoutGuide.Sheet {...guideSheet} />

      <ConfirmSheet
        {...discardSheet}
        title={WORKOUT_PLAN_EDITOR_COPY.discard.title}
        description={WORKOUT_PLAN_EDITOR_COPY.discard.description}
        confirmLabel={WORKOUT_PLAN_EDITOR_COPY.discard.confirm}
        isDestructive
      />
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
    sectionTitle: {
      paddingHorizontal: theme.spacing[1],
    },
    card: {
      borderRadius: theme.radii["2xl"],
      paddingVertical: theme.spacing[3],
      paddingHorizontal: theme.spacing[2.5],
    },
    submit: {
      flex: 1,
    },
  }
})
