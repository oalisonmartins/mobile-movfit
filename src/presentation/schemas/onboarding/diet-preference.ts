import z from "zod"
import { DIET_TYPES } from "@/application/adapters/diet"

export const dietPreferenceSchema = z.object({
  dietType: z.enum(DIET_TYPES, "Selecione o tipo de dieta"),
  mealsPerDay: z.number().int().min(1).max(8),
  restrictions: z.array(z.string()),
  allergies: z.array(z.string()),
})

export type DietPreferenceSchema = z.infer<typeof dietPreferenceSchema>
export type DraftDietPreferenceSchema = Partial<DietPreferenceSchema> &
  Pick<DietPreferenceSchema, "mealsPerDay" | "restrictions" | "allergies">
