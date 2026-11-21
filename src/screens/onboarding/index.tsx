import { RefObject } from "react"
import { Control, Controller, FieldErrors } from "react-hook-form"
import { View } from "react-native"
import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewRef,
} from "react-native-keyboard-controller"
import { EdgeInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { StickyFooter } from "@/components/common/Layout"
import { BodyStep } from "@/components/screens/onboarding/BodyStep"
import { CreatingPlan } from "@/components/screens/onboarding/CreatingPlan"
import { DietStep } from "@/components/screens/onboarding/DietStep"
import { FocusStep } from "@/components/screens/onboarding/FocusStep"
import { GoalStep } from "@/components/screens/onboarding/GoalStep"
import { PlanSummary } from "@/components/screens/onboarding/PlanSummary"
import { RoutineStep } from "@/components/screens/onboarding/RoutineStep"
import { StepHeader } from "@/components/screens/onboarding/StepHeader"
import { Topbar } from "@/components/screens/onboarding/Topbar"
import { TrainingStep } from "@/components/screens/onboarding/TrainingStep"
import {
  ONBOARDING_QUESTION_STEPS,
  ONBOARDING_STEPS_COUNT,
} from "@/constants/onboarding"
import { sizes, spacing } from "@/constants/theme"
import { ONBOARDING_COPY } from "@/copies/screens/onboarding"
import { UnitSystem } from "@/enums/profile"
import { OnboardingSchemaDraft } from "@/schemas/onboarding"

interface OnboardingScreenProps {
  control: Control<OnboardingSchemaDraft, { step: number }>
  draft: OnboardingSchemaDraft
  unitSystem: UnitSystem
  safeAreaInsets: EdgeInsets
  step: number
  errors: FieldErrors<OnboardingSchemaDraft>
  scroll: RefObject<KeyboardAwareScrollViewRef | null>
  isReady: boolean
  isCreating: boolean
  isSubmitting: boolean
  buttonLabel: string
  advance: () => Promise<void>
  goTo: (nextStep: number) => void
  signout: () => Promise<void>
}

export const OnboardingScreen = ({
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
  signout,
}: OnboardingScreenProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const questionStep = ONBOARDING_QUESTION_STEPS.at(step)

  if (isCreating) {
    return (
      <CreatingPlan
        trainingWeekDays={draft.workoutPreference.availableWeekDays}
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
          onBack={() => goTo(step - 1)}
          onSignout={() => signout()}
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
            render={({ field }) => (
              <GoalStep value={field.value} onChange={field.onChange} />
            )}
          />
        ) : null}

        {questionStep === "body" ? (
          <Controller
            control={control}
            name="profile"
            render={({ field }) => (
              <BodyStep
                value={field.value}
                onChange={field.onChange}
                errors={errors.profile}
              />
            )}
          />
        ) : null}

        {questionStep === "routine" ? (
          <Controller
            control={control}
            name="profile"
            render={({ field }) => (
              <RoutineStep
                value={field.value}
                onChange={field.onChange}
                errors={errors.profile}
              />
            )}
          />
        ) : null}

        {questionStep === "diet" ? (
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
        ) : null}

        {questionStep === "training" ? (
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
        ) : null}

        {questionStep === "focus" ? (
          <Controller
            control={control}
            name="workoutPreference.emphasizedMuscles"
            render={({ field: musclesField }) => (
              <Controller
                control={control}
                name="bodyMeasurements"
                render={({ field: measurementsField }) => (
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
                )}
              />
            )}
          />
        ) : null}
      </KeyboardAwareScrollView>

      <StickyFooter>
        <Button
          label={buttonLabel}
          size="lg"
          onPress={advance}
          loading={isSubmitting}
          style={{ flex: 1 }}
        />
      </StickyFooter>
    </View>
  )
}
