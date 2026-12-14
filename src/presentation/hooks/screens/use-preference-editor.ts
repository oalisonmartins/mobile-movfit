import { router, useLocalSearchParams } from "expo-router"
import { useMemo } from "react"
import { useForm, useWatch } from "react-hook-form"
import { IS_WORKOUT_PREFERENCE_UPDATE_ENABLED } from "@/constants/features"
import { ONBOARDING_QUESTION_STEPS } from "@/constants/onboarding"
import {
  isPreferenceSection,
  PREFERENCE_SECTION_STEPS,
} from "@/constants/preferences"
import { toast } from "@/infrastructure/lib/toast"
import { PREFERENCES_COPY } from "@/presentation/copies/screens/preferences"
import { useDietPreference } from "@/presentation/hooks/data/diet/use-diet-preference"
import { useProfile } from "@/presentation/hooks/data/profile/use-profile"
import { useUpdateDietPreference } from "@/presentation/hooks/data/profile/use-update-diet-preference"
import { useUpdateProfile } from "@/presentation/hooks/data/profile/use-update-profile"
import { useMe } from "@/presentation/hooks/data/user/use-me"
import { useRejectedExercises } from "@/presentation/hooks/data/workout/use-rejected-exercises"
import { useRestoreExercise } from "@/presentation/hooks/data/workout/use-restore-exercise"
import { useUpdateWorkoutPreference } from "@/presentation/hooks/data/workout/use-update-workout-preference"
import { useWorkoutPreference } from "@/presentation/hooks/data/workout/use-workout-preference"
import {
  dietPreferenceSchema,
  type OnboardingSchemaDraft,
  profileSchema,
  workoutPreferenceSchema,
} from "@/presentation/schemas/onboarding"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { onboardingStepResolver } from "@/utils/onboarding/step-resolver"
import { toPreferenceDraft } from "@/utils/preferences/to-preference-draft"

const BODY_FIELDS = {
  biologicalSex: true,
  birthDate: true,
  height: true,
  currentWeight: true,
  targetWeight: true,
  activityLevel: true,
} as const

const usePreferenceEditor = () => {
  const { section: sectionParam } = useLocalSearchParams<{ section: string }>()
  const isAvailable =
    sectionParam !== "workout" || IS_WORKOUT_PREFERENCE_UPDATE_ENABLED
  const section =
    isPreferenceSection(sectionParam) && isAvailable ? sectionParam : null
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const dietPreference = useDietPreference()
  const workoutPreference = useWorkoutPreference()
  const updateProfile = useUpdateProfile()
  const updateDietPreference = useUpdateDietPreference()
  const updateWorkoutPreference = useUpdateWorkoutPreference()
  const rejectedExercises = useRejectedExercises()
  const restoreExercise = useRestoreExercise()

  const draft = useMemo(
    () =>
      profile.data && dietPreference.data
        ? toPreferenceDraft({
            profile: profile.data,
            dietPreference: dietPreference.data,
            workoutPreference: workoutPreference.data,
          })
        : undefined,
    [profile.data, dietPreference.data, workoutPreference.data],
  )

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OnboardingSchemaDraft, { step: number }>({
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
    onError: (error: Error) => toast.error(error.message),
  }

  const save = (values: OnboardingSchemaDraft) => {
    if (isSaving) return

    const unitSystem = profile.data?.unitSystem

    if (section === "objective" && values.profile.goal) {
      updateProfile.mutate({ goal: values.profile.goal }, callbacks)
      return
    }

    if (section === "body" && unitSystem) {
      const body = profileSchema(unitSystem)
        .pick(BODY_FIELDS)
        .safeParse(values.profile)

      if (!body.success) return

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

      if (diet.success) updateDietPreference.mutate(diet.data, callbacks)
      return
    }

    if (section === "workout") {
      const parsedWorkoutPreference = workoutPreferenceSchema
        .omit({ emphasizedMuscles: true })
        .safeParse(values.workoutPreference)

      if (parsedWorkoutPreference.success)
        updateWorkoutPreference.mutate(parsedWorkoutPreference.data, callbacks)
    }
  }

  const isLoading =
    profile.isPending ||
    dietPreference.isPending ||
    workoutPreference.isPending ||
    !formProfile

  const getErrorMessage = () => {
    if (!section) return PREFERENCES_COPY.invalidSection
    if (profile.isError) return profile.error.message
    if (dietPreference.isError) return dietPreference.error.message
    if (section === "workout" && workoutPreference.isError)
      return workoutPreference.error.message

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
          ? (rejectedExercises.data ?? []).map(({ exerciseId, name }) => ({
              key: exerciseId,
              name,
              restoreLabel: PREFERENCES_COPY.rejectedExercises.restore,
              restoreAccessibilityLabel:
                PREFERENCES_COPY.rejectedExercises.describeRestore(name),
              onRestore: () =>
                restoreExercise.mutate(exerciseId, {
                  onError: error => toast.error(error.message),
                }),
            }))
          : [],
    },
  }
}

export type PreferenceEditorState = ReturnType<typeof usePreferenceEditor>

export default usePreferenceEditor
