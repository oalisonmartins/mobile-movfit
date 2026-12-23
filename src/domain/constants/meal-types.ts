import type { MealTypeOption } from "@/shared/types/meal-type"

export const CUSTOM_MEAL_TYPE_NAME_MAX_LENGTH = 30

export const CUSTOM_MEAL_TYPE_NAME_MIN_LENGTH = 3

export const DEFAULT_MEAL_TYPES: MealTypeOption[] = [
  {
    id: "breakfast",
    name: "Café da manhã",
    defaultTime: "07:00",
    isCustom: false,
  },
  {
    id: "morning-snack",
    name: "Lanche da manhã",
    defaultTime: "10:00",
    isCustom: false,
  },
  { id: "lunch", name: "Almoço", defaultTime: "12:30", isCustom: false },
  {
    id: "afternoon-snack",
    name: "Lanche da tarde",
    defaultTime: "16:00",
    isCustom: false,
  },
  {
    id: "pre-workout",
    name: "Pré-treino",
    defaultTime: "17:30",
    isCustom: false,
  },
  {
    id: "post-workout",
    name: "Pós-treino",
    defaultTime: "19:00",
    isCustom: false,
  },
  { id: "dinner", name: "Jantar", defaultTime: "20:00", isCustom: false },
  { id: "supper", name: "Ceia", defaultTime: "22:00", isCustom: false },
]
