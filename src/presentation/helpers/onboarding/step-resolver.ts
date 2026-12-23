import { zodResolver } from "@hookform/resolvers/zod"
import { Resolver } from "react-hook-form"
import { ONBOARDING_QUESTION_STEPS } from "@/application/adapters/onboarding"
import { DEFAULT_UNIT_SYSTEM } from "@/application/adapters/units"
import { LAST_QUESTION_STEP } from "@/presentation/constants/onboarding"
import { stepSchema } from "@/presentation/schemas/onboarding"
import { DraftOnboardingSchema } from "@/presentation/types/schemas/onboarding"

type OnboardingResolver = Resolver<DraftOnboardingSchema, { step: number }>

export function onboardingStepResolver(
  ...[values, context, options]: Parameters<OnboardingResolver>
): ReturnType<OnboardingResolver> {
  const schema = stepSchema(
    ONBOARDING_QUESTION_STEPS[Math.min(context?.step ?? 0, LAST_QUESTION_STEP)],
    values.profile.unitSystem ?? DEFAULT_UNIT_SYSTEM,
  )

  const resolver = zodResolver(schema, undefined, {
    raw: true,
  }) as unknown as Resolver<DraftOnboardingSchema, { step: number }>

  return resolver(values, context, options)
}
