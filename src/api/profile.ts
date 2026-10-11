import { useMutation, useQuery } from "@tanstack/react-query"

import { setTimezone } from "@/lib/format"
import { api } from "./client"
import { keys } from "./keys"
import { queryClient } from "./queryClient"
import type {
  CompleteOnboardingInput,
  DietPreference,
  OnboardingStatus,
  Profile,
  UpdateDietPreferenceInput,
  UpdateProfileInput,
  User,
  WorkoutPreference,
} from "./types"

/* Onboarding */

export const useOnboardingStatus = (enabled: boolean) =>
  useQuery({
    queryKey: keys.onboardingStatus,
    queryFn: async () => (await api.get<OnboardingStatus>("/onboarding/status")).data,
    enabled,
    staleTime: Number.POSITIVE_INFINITY,
  })

export const useCompleteOnboarding = () =>
  useMutation({
    mutationFn: async (input: CompleteOnboardingInput) => {
      try {
        await api.post("/onboarding", input)
      } catch (error) {
        // Já concluído: segue em frente
        if ((error as { code?: string }).code !== "ONBOARDING_ALREADY_COMPLETED") throw error
      }
    },
  })

/** Libera o app (tabs) depois da tela "Pronto" */
export const finishOnboarding = () => queryClient.invalidateQueries({ queryKey: keys.onboardingStatus })

/* Usuário */

export const useMe = (enabled = true) =>
  useQuery({
    queryKey: keys.me,
    queryFn: async () => {
      const { user } = (await api.get<{ user: User }>("/users/me")).data
      setTimezone(user.profile.timezone)
      return user
    },
    enabled,
    staleTime: 5 * 60_000,
  })

/* Preferências */

const invalidateGoals = () =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.me }),
    queryClient.invalidateQueries({ queryKey: keys.nutrition.all }),
    queryClient.invalidateQueries({ queryKey: keys.hydration.all }),
    queryClient.invalidateQueries({ queryKey: keys.dietPreference }),
    queryClient.invalidateQueries({ queryKey: keys.workoutPreference }),
  ])

export const updateProfile = async (input: UpdateProfileInput) =>
  (await api.patch<{ profile: Profile }>("/me/profile", input)).data.profile

export const updateDietPreference = async (input: UpdateDietPreferenceInput) =>
  (await api.patch<{ dietPreference: DietPreference }>("/me/diet-preference", input)).data.dietPreference

export const useUpdateProfile = () => useMutation({ mutationFn: updateProfile, onSuccess: invalidateGoals })

export const useUpdateDietPreference = () =>
  useMutation({ mutationFn: updateDietPreference, onSuccess: invalidateGoals })

/** Salva perfil + dieta de uma vez (tela Preferências) e invalida as metas */
export const useSavePreferences = () =>
  useMutation({
    mutationFn: async (input: { profile: UpdateProfileInput; dietPreference: UpdateDietPreferenceInput }) => {
      await updateProfile(input.profile)
      await updateDietPreference(input.dietPreference)
    },
    onSuccess: invalidateGoals,
  })

export const useWorkoutPreference = () =>
  useQuery({
    queryKey: keys.workoutPreference,
    queryFn: async () =>
      (await api.get<{ workoutPreference: WorkoutPreference }>("/me/workout-preference")).data.workoutPreference,
  })
