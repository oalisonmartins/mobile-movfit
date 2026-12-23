import { z } from "zod"
import { RECIPE_CATEGORIES } from "@/application/adapters/recipe"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"

const NAME_MIN_LENGTH = 3

export const recipeDraftSchema = z.object({
  name: z.string().trim().min(NAME_MIN_LENGTH, RECIPE_EDITOR_COPY.errors.name),
  description: z.string().trim(),
  coverImageUrl: z.string().nullable(),
  category: z.enum(RECIPE_CATEGORIES).nullable(),
  ingredients: z
    .array(
      z.object({
        foodId: z.string().min(1),
        amount: z.number().positive(RECIPE_EDITOR_COPY.errors.amount),
      }),
    )
    .min(1, RECIPE_EDITOR_COPY.errors.ingredients),
})

export type RecipeDraftInput = z.input<typeof recipeDraftSchema>
