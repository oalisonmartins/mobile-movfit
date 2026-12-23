import { useIsFetching } from "@tanstack/react-query"
import { useRef, useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { KeyboardAwareScrollViewRef } from "react-native-keyboard-controller"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { DEFAULT_UNIT_SYSTEM } from "@/application/adapters/units"
import { FALLBACK_ERROR_MESSAGE } from "@/application/constants/fallback-error-message"
import { onboardingController } from "@/application/controllers/onboarding-controller"
import { userController } from "@/application/controllers/user-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import {
  CREATING_STEP,
  LAST_QUESTION_STEP,
  SUMMARY_STEP,
} from "@/presentation/constants/onboarding"
import { ONBOARDING_ACTIONS_COPY } from "@/presentation/copies/screens/onboarding"
import { onboardingStepResolver } from "@/presentation/helpers/onboarding/step-resolver"
import { toCompleteOnboardingInput } from "@/presentation/helpers/onboarding/to-complete-onboarding-input"
import { useSignOut } from "@/presentation/hooks/auth/use-sign-out"
import { DraftOnboardingSchema } from "@/presentation/types/schemas/onboarding"
import { ApiError } from "@/shared/errors/api-error"
import { getDeviceTimezone } from "@/shared/helpers/get-device-timezone"
import { wait } from "@/shared/helpers/wait"
import { toast } from "@/shared/lib/toast"

const MIN_CREATING_DURATION = 1200

export function useOnboarding() {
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
  } = useForm<DraftOnboardingSchema, { step: number }>({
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

  const { signOut } = useSignOut()

  const isReady = step === SUMMARY_STEP
  const fetchingNutritionCount = useIsFetching({
    queryKey: [...keys.nutritions.all(), "progress"],
  })
  const fetchingHydrationCount = useIsFetching({
    queryKey: [...keys.hydrations.all(), "progress"],
  })
  const isSummaryLoading =
    isReady && fetchingNutritionCount + fetchingHydrationCount > 0
  const isCreating = step === CREATING_STEP

  function goTo(nextStep: number) {
    clearErrors()
    setStep(nextStep)

    scroll.current?.scrollTo({
      y: 0,
      animated: false,
    })
  }

  async function onValid(draft: DraftOnboardingSchema) {
    if (step !== LAST_QUESTION_STEP) {
      return goTo(step + 1)
    }

    goTo(CREATING_STEP)

    try {
      await Promise.all([
        onboardingController.completeOnboarding(
          toCompleteOnboardingInput(draft),
        ),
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

  function onInvalid() {
    toast.error(ONBOARDING_ACTIONS_COPY.invalidFields)
  }

  async function advance() {
    if (isReady) {
      if (isFinishing) {
        return
      }

      try {
        setIsFinishing(true)
        const me = await userController.getMe()
        queryClient.setQueryData(keys.users.me(), me)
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
    isSubmitting: isSubmitting || isFinishing || isSummaryLoading,
    unitSystem,
    draft: getValues(),
    advance,
    goTo,
    signOut,
  }
}
