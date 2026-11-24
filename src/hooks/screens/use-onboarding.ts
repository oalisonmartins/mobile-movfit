import { useRef, useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { KeyboardAwareScrollViewRef } from "react-native-keyboard-controller"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { ApiError } from "@/api/errors"
import { FALLBACK_ERROR_MESSAGE } from "@/constants/fallback-error-message"
import {
  CREATING_STEP,
  LAST_QUESTION_STEP,
  SUMMARY_STEP,
} from "@/constants/onboarding"
import { DEFAULT_UNIT_SYSTEM } from "@/constants/units"
import { ONBOARDING_ACTIONS_COPY } from "@/copies/screens/onboarding"
import useSignout from "@/hooks/use-signout"
import { toast } from "@/lib/toast"
import { OnboardingSchemaDraft } from "@/schemas/onboarding"
import { onboardingService } from "@/services/onboarding-service"
import { getDeviceTimezone } from "@/utils/dates/get-device-timezone"
import { onboardingStepResolver } from "@/utils/onboarding/step-resolver"
import { toCompleteOnboardingInput } from "@/utils/onboarding/to-complete-onboarding-input"
import { wait } from "@/utils/wait"

const MIN_CREATING_DURATION = 1200

const useOnboarding = () => {
  const [step, setStep] = useState(0)
  const [isFinishing, setIsFinishing] = useState(false)
  const scroll = useRef<KeyboardAwareScrollViewRef>(null)

  const safeAreaInsets = useSafeAreaInsets()

  const {
    control,
    handleSubmit,
    clearErrors,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<OnboardingSchemaDraft, { step: number }>({
    resolver: onboardingStepResolver,
    context: { step },
    reValidateMode: "onChange",
    mode: "onSubmit",
    defaultValues: {
      profile: {
        goal: "MAINTENANCE",
        biologicalSex: "MALE",
        birthDate: "",
        unitSystem: DEFAULT_UNIT_SYSTEM,
        height: "",
        currentWeight: "",
        targetWeight: "",
        activityLevel: "MODERATELY_ACTIVE",
        timezone: getDeviceTimezone(),
        locale: "pt-BR",
      },
      dietPreference: {
        dietType: "STANDARD",
        mealsPerDay: 4,
        restrictions: [],
        allergies: [],
      },
      workoutPreference: {
        experienceLevel: "INTERMEDIATE",
        sessionsDuration: "MEDIUM",
        availableWeekDays: ["MONDAY", "WEDNESDAY", "FRIDAY"],
        emphasizedMuscles: [],
      },
      bodyMeasurements: {},
    },
  })

  const unitSystem =
    useWatch({
      control,
      name: "profile.unitSystem",
    }) ?? DEFAULT_UNIT_SYSTEM

  const { signout } = useSignout()

  const isReady = step === SUMMARY_STEP
  const isCreating = step === CREATING_STEP

  const goTo = (nextStep: number) => {
    clearErrors()
    setStep(nextStep)

    scroll.current?.scrollTo({
      y: 0,
      animated: false,
    })
  }

  const onValid = async (draft: OnboardingSchemaDraft) => {
    if (step !== LAST_QUESTION_STEP) {
      return goTo(step + 1)
    }

    goTo(CREATING_STEP)

    try {
      await Promise.all([
        onboardingService.completeOnboarding(toCompleteOnboardingInput(draft)),
        wait(MIN_CREATING_DURATION),
      ])
      goTo(SUMMARY_STEP)
    } catch (error) {
      goTo(LAST_QUESTION_STEP)
      toast.error(
        error instanceof ApiError ? error.message : FALLBACK_ERROR_MESSAGE,
      )
    }
  }

  const onInvalid = () => {
    toast.error(ONBOARDING_ACTIONS_COPY.invalidFields)
  }

  const advance = async () => {
    if (isReady) {
      if (isFinishing) {
        return
      }

      try {
        setIsFinishing(true)
        await onboardingService.finishOnboarding()
      } catch (error) {
        toast.error(
          error instanceof ApiError ? error.message : FALLBACK_ERROR_MESSAGE,
        )
      } finally {
        setIsFinishing(false)
      }

      return
    }

    await handleSubmit(onValid, onInvalid)()
  }

  const buttonLabel = isReady
    ? ONBOARDING_ACTIONS_COPY.start
    : step === LAST_QUESTION_STEP
      ? ONBOARDING_ACTIONS_COPY.createPlan
      : ONBOARDING_ACTIONS_COPY.continue

  return {
    control,
    step,
    safeAreaInsets,
    errors,
    scroll,
    isReady,
    isCreating,
    buttonLabel,
    isSubmitting: isSubmitting || isFinishing,
    unitSystem,
    draft: getValues(),
    advance,
    goTo,
    signout,
  }
}

export default useOnboarding
