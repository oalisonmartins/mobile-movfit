export const ONBOARDING_QUESTION_STEPS = [
  "goal",
  "body",
  "routine",
  "diet",
  "workout",
  "focus",
] as const

export type OnboardingQuestionStep = (typeof ONBOARDING_QUESTION_STEPS)[number]
