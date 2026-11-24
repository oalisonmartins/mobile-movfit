import type { OnboardingQuestionStep } from "@/constants/onboarding"

export const PREFERENCE_SECTIONS = [
  "objective",
  "body",
  "diet",
  "workout",
] as const

export type PreferenceSection = (typeof PREFERENCE_SECTIONS)[number]

export const PREFERENCE_SECTION_STEPS: Record<
  PreferenceSection,
  OnboardingQuestionStep
> = {
  objective: "goal",
  body: "body",
  diet: "diet",
  workout: "workout",
}

export const isPreferenceSection = (
  value: string | undefined,
): value is PreferenceSection =>
  PREFERENCE_SECTIONS.some(section => section === value)
