import { RefObject } from "react"
import { Control, Controller, FieldErrors } from "react-hook-form"
import { View } from "react-native"
import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewRef,
} from "react-native-keyboard-controller"
import { EdgeInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { ONBOARDING_QUESTION_STEPS } from "@/application/adapters/onboarding"
import { UnitSystem } from "@/application/adapters/profile"
import { BodyStep } from "@/presentation/components/screens/onboarding/body-step"
import { CreatingPlan } from "@/presentation/components/screens/onboarding/creating-plan"
import { DietStep } from "@/presentation/components/screens/onboarding/diet-step"
import { FocusStep } from "@/presentation/components/screens/onboarding/focus-step"
import { GoalStep } from "@/presentation/components/screens/onboarding/goal-step"
import { PlanSummary } from "@/presentation/components/screens/onboarding/plan-summary"
import { RoutineStep } from "@/presentation/components/screens/onboarding/routine-step"
import { StepHeader } from "@/presentation/components/screens/onboarding/step-header"
import { Topbar } from "@/presentation/components/screens/onboarding/topbar"
import { WorkoutStep } from "@/presentation/components/screens/onboarding/workout-step"
import { ONBOARDING_STEPS_COUNT } from "@/presentation/constants/onboarding"
import { ONBOARDING_COPY } from "@/presentation/copies/screens/onboarding"
import { DraftOnboardingSchema } from "@/presentation/types/schemas/onboarding"
import { Button } from "@/shared/components/button"
import { StickyFooter } from "@/shared/components/layout"
import { sizes, spacing } from "@/shared/theme"

interface OnboardingScreenProps {
  control: Control<DraftOnboardingSchema, { step: number }>
  draft: DraftOnboardingSchema
  unitSystem: UnitSystem
  safeAreaInsets: EdgeInsets
  step: number
  errors: FieldErrors<DraftOnboardingSchema>
  scroll: RefObject<KeyboardAwareScrollViewRef | null>
  isReady: boolean
  isCreating: boolean
  isSubmitting: boolean
  buttonLabel: string
  advance: () => Promise<void>
  goTo: (nextStep: number) => void
  signOut: () => Promise<void>
}

export function OnboardingScreen({
  control,
  draft,
  unitSystem,
  safeAreaInsets,
  step,
  errors,
  scroll,
  isReady,
  isCreating,
  isSubmitting,
  buttonLabel,
  advance,
  goTo,
  signOut,
}: OnboardingScreenProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const questionStep = ONBOARDING_QUESTION_STEPS.at(step)

  if (isCreating) {
    return (
      <CreatingPlan
        workoutWeekDays={draft.workoutPreference.availableWeekDays}
      />
    )
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      {isReady ? (
        <View style={{ height: safeAreaInsets.top + spacing[4] }} />
      ) : (
        <Topbar
          step={step}
          isBackDisabled={isSubmitting}
          onBack={() => {
            goTo(step - 1)
          }}
          onSignout={() => {
            return signOut()
          }}
        />
      )}

      <KeyboardAwareScrollView
        ref={scroll}
        bottomOffset={sizes.button.lg + spacing[8]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: sizes.screen.paddingX,
          paddingTop: spacing[2],
          paddingBottom:
            sizes.screen.contentBottomWithFooter + safeAreaInsets.bottom,
          gap: spacing[5],
        }}
      >
        {isReady ? <PlanSummary draft={draft} /> : null}

        {questionStep ? (
          <StepHeader
            step={step + 1}
            total={ONBOARDING_STEPS_COUNT}
            copy={ONBOARDING_COPY[questionStep]}
          />
        ) : null}

        {questionStep === "goal" ? (
          <Controller
            control={control}
            name="profile.goal"
            render={({ field }) => {
              return <GoalStep value={field.value} onChange={field.onChange} />
            }}
          />
        ) : null}

        {questionStep === "body" ? (
          <Controller
            control={control}
            name="profile"
            render={({ field }) => {
              return (
                <BodyStep
                  value={field.value}
                  onChange={field.onChange}
                  errors={errors.profile}
                />
              )
            }}
          />
        ) : null}

        {questionStep === "routine" ? (
          <Controller
            control={control}
            name="profile"
            render={({ field }) => {
              return (
                <RoutineStep
                  value={field.value}
                  onChange={field.onChange}
                  errors={errors.profile}
                />
              )
            }}
          />
        ) : null}

        {questionStep === "diet" ? (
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
        ) : null}

        {questionStep === "workout" ? (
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
        ) : null}

        {questionStep === "focus" ? (
          <Controller
            control={control}
            name="workoutPreference.emphasizedMuscles"
            render={({ field: musclesField }) => {
              return (
                <Controller
                  control={control}
                  name="bodyMeasurements"
                  render={({ field: measurementsField }) => {
                    return (
                      <FocusStep
                        muscles={musclesField.value}
                        measurements={measurementsField.value}
                        unitSystem={unitSystem}
                        musclesError={
                          errors.workoutPreference?.emphasizedMuscles?.message
                        }
                        measurementsErrors={errors.bodyMeasurements}
                        onMusclesChange={musclesField.onChange}
                        onMeasurementsChange={measurementsField.onChange}
                      />
                    )
                  }}
                />
              )
            }}
          />
        ) : null}
      </KeyboardAwareScrollView>

      <StickyFooter>
        <Button
          label={buttonLabel}
          size="lg"
          onPress={advance}
          isLoading={isSubmitting}
          style={{ flex: 1 }}
        />
      </StickyFooter>
    </View>
  )
}
