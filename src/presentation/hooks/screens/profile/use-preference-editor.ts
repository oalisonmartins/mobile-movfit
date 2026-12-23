import { router, useLocalSearchParams } from "expo-router"
import { useMemo } from "react"
import { useForm, useWatch } from "react-hook-form"
import { ONBOARDING_QUESTION_STEPS } from "@/application/adapters/onboarding"
import { IS_WORKOUT_PREFERENCE_UPDATE_ENABLED } from "@/application/constants/features"
import { parseInputDate } from "@/application/helpers/dates/parse-input-date"
import { useGetDietPreference } from "@/application/hooks/data/diet/use-get-diet-preference"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useUpdateDietPreference } from "@/application/hooks/data/profile/use-update-diet-preference"
import { useUpdateProfile } from "@/application/hooks/data/profile/use-update-profile"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { useGetRejectedExercises } from "@/application/hooks/data/workout/use-get-rejected-exercises"
import { useGetWorkoutPreference } from "@/application/hooks/data/workout/use-get-workout-preference"
import { useRestoreExercise } from "@/application/hooks/data/workout/use-restore-exercise"
import { useUpdateWorkoutPreference } from "@/application/hooks/data/workout/use-update-workout-preference"
import {
  isPreferenceSection,
  PREFERENCE_SECTION_STEPS,
} from "@/presentation/constants/preferences"
import { PREFERENCES_COPY } from "@/presentation/copies/screens/preferences"
import { onboardingStepResolver } from "@/presentation/helpers/onboarding/step-resolver"
import { toDraftPreference } from "@/presentation/helpers/preferences/to-draft-preference"
import {
  dietPreferenceSchema,
  profileSchema,
  workoutPreferenceSchema,
} from "@/presentation/schemas/onboarding"
import { DraftOnboardingSchema } from "@/presentation/types/schemas/onboarding"
import { parseDecimal } from "@/shared/helpers/parse-decimal"
import { toast } from "@/shared/lib/toast"

const BODY_FIELDS = {
  biologicalSex: true,
  birthDate: true,
  height: true,
  currentWeight: true,
  targetWeight: true,
  activityLevel: true,
} as const

export type UsePreferenceEditorReturn = ReturnType<typeof usePreferenceEditor>

export function usePreferenceEditor() {
  const { section: sectionParam } = useLocalSearchParams<{ section: string }>()
  const isAvailable =
    sectionParam !== "workout" || IS_WORKOUT_PREFERENCE_UPDATE_ENABLED
  const section =
    isPreferenceSection(sectionParam) && isAvailable ? sectionParam : null
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)
  const dietPreference = useGetDietPreference()
  const workoutPreference = useGetWorkoutPreference()
  const updateProfile = useUpdateProfile()
  const updateDietPreference = useUpdateDietPreference()
  const updateWorkoutPreference = useUpdateWorkoutPreference()
  const rejectedExercises = useGetRejectedExercises()
  const restoreExercise = useRestoreExercise()

  const draft = useMemo(() => {
    return profile.data && dietPreference.data
      ? toDraftPreference({
          profile: profile.data,
          dietPreference: dietPreference.data,
          workoutPreference: workoutPreference.data,
        })
      : undefined
  }, [profile.data, dietPreference.data, workoutPreference.data])

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<DraftOnboardingSchema, { step: number }>({
    resolver: onboardingStepResolver,
    context: {
      step: ONBOARDING_QUESTION_STEPS.indexOf(
        PREFERENCE_SECTION_STEPS[section ?? "objective"],
      ),
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
    values: draft,
    resetOptions: { keepDirtyValues: true },
  })

  const formProfile = useWatch({ control, name: "profile" })
  const isSaving =
    updateProfile.isPending ||
    updateDietPreference.isPending ||
    updateWorkoutPreference.isPending

  const callbacks = {
    onSuccess: () => {
      toast.success(PREFERENCES_COPY.saved)
      router.back()
    },
    onError: (error: Error) => {
      return toast.error(error.message)
    },
  }

  function save(values: DraftOnboardingSchema) {
    if (isSaving) {
      return
    }

    const unitSystem = profile.data?.unitSystem

    if (section === "objective" && values.profile.goal) {
      updateProfile.mutate({ goal: values.profile.goal }, callbacks)
      return
    }

    if (section === "body" && unitSystem) {
      const body = profileSchema(unitSystem)
        .pick(BODY_FIELDS)
        .safeParse(values.profile)

      if (!body.success) {
        return
      }

      const birthDate = parseInputDate(body.data.birthDate)

      updateProfile.mutate(
        {
          biologicalSex: body.data.biologicalSex,
          height: body.data.height,
          currentWeight: body.data.currentWeight,
          activityLevel: body.data.activityLevel,
          ...(birthDate ? { birthDate } : {}),
          ...(body.data.targetWeight
            ? { targetWeight: parseDecimal(body.data.targetWeight) }
            : {}),
        },
        callbacks,
      )
      return
    }

    if (section === "diet") {
      const diet = dietPreferenceSchema.safeParse(values.dietPreference)

      if (diet.success) {
        updateDietPreference.mutate(diet.data, callbacks)
      }

      return
    }

    if (section === "workout") {
      const parsedWorkoutPreference = workoutPreferenceSchema
        .omit({ emphasizedMuscles: true })
        .safeParse(values.workoutPreference)

      if (parsedWorkoutPreference.success) {
        updateWorkoutPreference.mutate(parsedWorkoutPreference.data, callbacks)
      }
    }
  }

  const isLoading =
    profile.isPending ||
    dietPreference.isPending ||
    workoutPreference.isPending ||
    !formProfile

  function getErrorMessage() {
    if (!section) {
      return PREFERENCES_COPY.invalidSection
    }
    if (profile.isError) {
      return profile.error.message
    }
    if (dietPreference.isError) {
      return dietPreference.error.message
    }
    if (section === "workout" && workoutPreference.isError) {
      return workoutPreference.error.message
    }
    return null
  }

  return {
    section,
    title: section ? PREFERENCES_COPY.sections[section].title : "",
    description: section ? PREFERENCES_COPY.sections[section].description : "",
    onBack: router.back,
    isLoading: Boolean(section) && isLoading,
    errorMessage: getErrorMessage(),
    onRetry: () => {
      profile.refetch()
      dietPreference.refetch()
      workoutPreference.refetch()
    },
    control,
    errors,
    isSaving,
    onSave: handleSubmit(save),
    rejectedExercises: {
      title: PREFERENCES_COPY.rejectedExercises.title,
      description: PREFERENCES_COPY.rejectedExercises.description,
      items:
        section === "workout"
          ? (rejectedExercises.data ?? []).map(({ exerciseId, name }) => {
              return {
                key: exerciseId,
                name,
                restoreLabel: PREFERENCES_COPY.rejectedExercises.restore,
                restoreAccessibilityLabel:
                  PREFERENCES_COPY.rejectedExercises.describeRestore(name),
                onRestore: () => {
                  restoreExercise.mutate(exerciseId, {
                    onError: error => {
                      return toast.error(error.message)
                    },
                  })
                },
              }
            })
          : [],
    },
  }
}
