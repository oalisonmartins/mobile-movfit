import z from "zod"
import { OnboardingQuestionStep } from "@/application/adapters/onboarding"
import { UnitSystem } from "@/application/adapters/profile"
import { STEP_PROFILE_FIELDS } from "@/presentation/constants/schemas/onboarding"
import { StepValues } from "@/presentation/types/schemas/onboarding"
import { bodyMeasurementsSchema } from "./body-measurements"
import { dietPreferenceSchema } from "./diet-preference"
import { profileSchema } from "./profile"
import { workoutPreferenceSchema } from "./workout-preference"

export function stepSchema(
  step: OnboardingQuestionStep,
  unitSystem: UnitSystem,
): z.ZodType<StepValues, StepValues> {
  if (step === "goal" || step === "body" || step === "routine") {
    return z.object({
      profile: profileSchema(unitSystem).pick(STEP_PROFILE_FIELDS[step]),
    })
  }

  if (step === "diet") {
    return z.object({
      dietPreference: dietPreferenceSchema,
    })
  }

  if (step === "workout") {
    return z.object({
      workoutPreference: workoutPreferenceSchema.omit({
        emphasizedMuscles: true,
      }),
    })
  }

  return z.object({
    workoutPreference: workoutPreferenceSchema.pick({
      emphasizedMuscles: true,
    }),
    bodyMeasurements: bodyMeasurementsSchema(unitSystem),
  })
}
