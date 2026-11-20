import { zodResolver } from "@hookform/resolvers/zod"
import { Resolver } from "react-hook-form"
import { DEFAULT_UNIT_SYSTEM } from "@/constants/units"
import { OnboardingSchemaDraft, stepSchema } from "@/schemas/onboarding"

export const onboardingStepResolver: Resolver<
  OnboardingSchemaDraft,
  { step: number }
> = (values, context, options) => {
  const schema = stepSchema(
    context?.step ?? 0,
    values.profile.unitSystem ?? DEFAULT_UNIT_SYSTEM,
  )

  const resolver = zodResolver(schema, undefined, {
    raw: true,
  }) as unknown as Resolver<OnboardingSchemaDraft, { step: number }>

  return resolver(values, context, options)
}
