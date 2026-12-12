import { zodResolver } from "@hookform/resolvers/zod"
import { Resolver } from "react-hook-form"
import {
  LAST_QUESTION_STEP,
  ONBOARDING_QUESTION_STEPS,
} from "@/constants/onboarding"
import { DEFAULT_UNIT_SYSTEM } from "@/constants/units"
import {
  OnboardingSchemaDraft,
  stepSchema,
} from "@/presentation/schemas/onboarding"

export const onboardingStepResolver: Resolver<
  OnboardingSchemaDraft,
  { step: number }
> = (values, context, options) => {
  const schema = stepSchema(
    ONBOARDING_QUESTION_STEPS[Math.min(context?.step ?? 0, LAST_QUESTION_STEP)],
    values.profile.unitSystem ?? DEFAULT_UNIT_SYSTEM,
  )

  const resolver = zodResolver(schema, undefined, {
    raw: true,
  }) as unknown as Resolver<OnboardingSchemaDraft, { step: number }>

  return resolver(values, context, options)
}
