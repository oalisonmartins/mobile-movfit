import { Controller } from "react-hook-form"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { BodyStep } from "@/presentation/components/screens/onboarding/body-step"
import { DietStep } from "@/presentation/components/screens/onboarding/diet-step"
import { GoalStep } from "@/presentation/components/screens/onboarding/goal-step"
import { RoutineStep } from "@/presentation/components/screens/onboarding/routine-step"
import { WorkoutStep } from "@/presentation/components/screens/onboarding/workout-step"
import { RejectedExercises } from "@/presentation/components/screens/preferences/rejected-exercises"
import { Button } from "@/presentation/components/shared/button"
import {
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import {
  BackHeader,
  Screen,
  StickyFooter,
} from "@/presentation/components/shared/layout"
import { Text } from "@/presentation/components/shared/text"
import { PREFERENCES_COPY } from "@/presentation/copies/screens/preferences"
import type { PreferenceEditorState } from "@/presentation/hooks/screens/use-preference-editor"

type Props = PreferenceEditorState

export const PreferenceEditorScreen = ({
  section,
  title,
  description,
  onBack,
  isLoading,
  errorMessage,
  onRetry,
  control,
  errors,
  isSaving,
  onSave,
  rejectedExercises,
}: Props) => {
  const renderSection = () => {
    if (section === "objective")
      return (
        <Controller
          control={control}
          name="profile.goal"
          render={({ field }) => (
            <GoalStep value={field.value} onChange={field.onChange} />
          )}
        />
      )

    if (section === "body")
      return (
        <Controller
          control={control}
          name="profile"
          render={({ field }) => (
            <View style={styles.body}>
              <BodyStep
                value={field.value}
                onChange={field.onChange}
                errors={errors.profile}
              />
              <RoutineStep
                value={field.value}
                onChange={field.onChange}
                errors={errors.profile}
                hasRegion={false}
              />
            </View>
          )}
        />
      )

    if (section === "workout")
      return (
        <Controller
          control={control}
          name="workoutPreference"
          render={({ field }) => (
            <WorkoutStep
              value={field.value}
              onChange={field.onChange}
              errors={errors.workoutPreference}
            />
          )}
        />
      )

    return (
      <Controller
        control={control}
        name="dietPreference"
        render={({ field }) => (
          <DietStep
            value={field.value}
            onChange={field.onChange}
            errors={errors.dietPreference}
          />
        )}
      />
    )
  }

  const renderContent = () => {
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={onRetry} />
    if (isLoading) return <ScreenSkeleton cards={3} />

    return (
      <>
        <Text variant="sm" tone="muted">
          {description}
        </Text>
        {renderSection()}
        {rejectedExercises.items.length > 0 ? (
          <RejectedExercises.Root
            title={rejectedExercises.title}
            description={rejectedExercises.description}
          >
            {rejectedExercises.items.map(({ key, ...exercise }) => (
              <RejectedExercises.Row key={key} {...exercise} />
            ))}
          </RejectedExercises.Root>
        ) : null}
      </>
    )
  }

  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      header={
        <BackHeader
          title={title}
          onBack={onBack}
          backLabel={PREFERENCES_COPY.back}
        />
      }
      footer={
        isLoading || errorMessage ? undefined : (
          <StickyFooter>
            <Button
              label={PREFERENCES_COPY.save}
              size="lg"
              isLoading={isSaving}
              style={styles.save}
              onPress={onSave}
            />
          </StickyFooter>
        )
      }
    >
      {renderContent()}
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing[4],
    gap: spacing[4],
  },
  body: {
    gap: spacing[5],
  },
  save: {
    flex: 1,
  },
})
