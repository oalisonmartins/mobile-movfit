import { Controller } from "react-hook-form"
import { StyleSheet, View } from "react-native"
import { Button } from "@/components/common/Button"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader, Screen, StickyFooter } from "@/components/common/Layout"
import { Text } from "@/components/common/Text"
import { BodyStep } from "@/components/screens/onboarding/BodyStep"
import { DietStep } from "@/components/screens/onboarding/DietStep"
import { GoalStep } from "@/components/screens/onboarding/GoalStep"
import { RoutineStep } from "@/components/screens/onboarding/RoutineStep"
import { TrainingStep } from "@/components/screens/onboarding/TrainingStep"
import { spacing } from "@/constants/theme"
import { PREFERENCES_COPY } from "@/copies/screens/preferences"
import type { PreferenceEditorState } from "@/hooks/screens/use-preference-editor"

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
                showRegion={false}
              />
            </View>
          )}
        />
      )

    if (section === "training")
      return (
        <Controller
          control={control}
          name="workoutPreference"
          render={({ field }) => (
            <TrainingStep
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
      </>
    )
  }

  return (
    <Screen
      withDock={false}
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
              loading={isSaving}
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
