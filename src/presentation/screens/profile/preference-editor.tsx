import { Controller } from "react-hook-form"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { BodyStep } from "@/presentation/components/screens/onboarding/body-step"
import { DietStep } from "@/presentation/components/screens/onboarding/diet-step"
import { GoalStep } from "@/presentation/components/screens/onboarding/goal-step"
import { RoutineStep } from "@/presentation/components/screens/onboarding/routine-step"
import { WorkoutStep } from "@/presentation/components/screens/onboarding/workout-step"
import { RejectedExercises } from "@/presentation/components/screens/preferences/rejected-exercises"
import { PREFERENCES_COPY } from "@/presentation/copies/screens/preferences"
import { UsePreferenceEditorReturn } from "@/presentation/hooks/screens/profile/use-preference-editor"
import { Button } from "@/shared/components/button"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { BackHeader, Screen, StickyFooter } from "@/shared/components/layout"
import { Text } from "@/shared/components/text"

interface PreferenceEditorScreenProps extends UsePreferenceEditorReturn {}

export function PreferenceEditorScreen({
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
}: PreferenceEditorScreenProps) {
  function renderSection() {
    if (section === "objective") {
      return (
        <Controller
          control={control}
          name="profile.goal"
          render={({ field }) => {
            return <GoalStep value={field.value} onChange={field.onChange} />
          }}
        />
      )
    }

    if (section === "body") {
      return (
        <Controller
          control={control}
          name="profile"
          render={({ field }) => {
            return (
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
            )
          }}
        />
      )
    }

    if (section === "workout") {
      return (
        <Controller
          control={control}
          name="workoutPreference"
          render={({ field }) => {
            return (
              <WorkoutStep
                value={field.value}
                onChange={field.onChange}
                errors={errors.workoutPreference}
              />
            )
          }}
        />
      )
    }

    return (
      <Controller
        control={control}
        name="dietPreference"
        render={({ field }) => {
          return (
            <DietStep
              value={field.value}
              onChange={field.onChange}
              errors={errors.dietPreference}
            />
          )
        }}
      />
    )
  }

  function renderContent() {
    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={onRetry} />
    }
    if (isLoading) {
      return <ScreenSkeleton cards={3} />
    }

    return (
      <>
        <Text variant="sm" tone="muted">
          {description}
        </Text>
        {renderSection()}
        {rejectedExercises.items.length > 0 && (
          <RejectedExercises.Root
            title={rejectedExercises.title}
            description={rejectedExercises.description}
          >
            {rejectedExercises.items.map(rejectedExercise => {
              return (
                <RejectedExercises.Row
                  key={rejectedExercise.key}
                  name={rejectedExercise.name}
                  onRestore={rejectedExercise.onRestore}
                  restoreLabel={rejectedExercise.restoreLabel}
                  restoreAccessibilityLabel={
                    rejectedExercise.restoreAccessibilityLabel
                  }
                />
              )
            })}
          </RejectedExercises.Root>
        )}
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

const styles = StyleSheet.create(theme => {
  return {
    content: {
      paddingTop: theme.spacing[4],
      gap: theme.spacing[4],
    },
    body: {
      gap: theme.spacing[5],
    },
    save: {
      flex: 1,
    },
  }
})
