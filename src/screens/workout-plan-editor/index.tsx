import { BookOpen, X } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Button, IconButton } from "@/components/common/Button"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { Input } from "@/components/common/Input"
import { BackHeader, Screen, StickyFooter } from "@/components/common/Layout"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { Text } from "@/components/common/Text"
import { WeekDayPicker } from "@/components/common/WeekDayPicker"
import { TrainingGuide } from "@/components/screens/workout/TrainingGuide"
import { SuggestedNotice } from "@/components/screens/workout-plan-editor/SuggestedNotice"
import { TrainingList } from "@/components/screens/workout-plan-editor/TrainingList"
import { radii, sizes, spacing } from "@/constants/theme"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/copies/screens/workout-plan-editor"
import type { WorkoutPlanEditorState } from "@/hooks/useWorkoutPlanEditor"

type Props = WorkoutPlanEditorState

export const WorkoutPlanEditorScreen = ({
  title,
  isPending,
  errorMessage,
  refresh,
  onCancel,
  onOpenGuide,
  isSuggested,
  name,
  days,
  trainings,
  mode,
  submitLabel,
  isSubmitting,
  onSubmit,
  guideSheet,
  discardSheet,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  const renderContent = () => {
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={refresh} />
    if (isPending) return <ScreenSkeleton cards={3} />

    return (
      <>
        {isSuggested ? (
          <SuggestedNotice text={WORKOUT_PLAN_EDITOR_COPY.suggested} />
        ) : null}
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
          {days.error ? (
            <Text variant="caption" tone="danger">
              {days.error}
            </Text>
          ) : null}
        </View>
        <View style={styles.section}>
          <Text variant="label" tone="secondary" style={styles.sectionTitle}>
            {WORKOUT_PLAN_EDITOR_COPY.trainings}
          </Text>
          {trainings.length > 0 ? (
            <TrainingList.Root>
              {trainings.map(({ key, ...training }, trainingIndex) => (
                <TrainingList.Row
                  key={key}
                  {...training}
                  isFirst={trainingIndex === 0}
                />
              ))}
            </TrainingList.Root>
          ) : (
            <Text variant="sm" tone="muted" style={styles.sectionTitle}>
              {WORKOUT_PLAN_EDITOR_COPY.noTrainings}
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
        withDock={false}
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
          isPending || errorMessage ? undefined : (
            <StickyFooter>
              <Button
                label={submitLabel}
                size="lg"
                loading={isSubmitting}
                style={styles.submit}
                onPress={onSubmit}
              />
            </StickyFooter>
          )
        }
      >
        {renderContent()}
      </Screen>
      <TrainingGuide.Sheet {...guideSheet} />
      <ConfirmSheet
        {...discardSheet}
        title={WORKOUT_PLAN_EDITOR_COPY.discard.title}
        description={WORKOUT_PLAN_EDITOR_COPY.discard.description}
        confirmLabel={WORKOUT_PLAN_EDITOR_COPY.discard.confirm}
        destructive
      />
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
  sectionTitle: {
    paddingHorizontal: spacing[1],
  },
  card: {
    borderRadius: radii["2xl"],
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[2.5],
  },
  submit: {
    flex: 1,
  },
})
