import {
  CALORIES_PER_GRAM,
  MACRO_KEYS,
  type MacroKey,
} from "@/constants/nutrients"

export type MacroGrams = Record<MacroKey, number>

export const getMacroCalorieShares = (macroGrams: MacroGrams) => {
  const caloriesByMacro = MACRO_KEYS.map(macroKey => ({
    macroKey,
    calories: Math.max(macroGrams[macroKey], 0) * CALORIES_PER_GRAM[macroKey],
  }))
  const totalCalories = caloriesByMacro.reduce(
    (total, macro) => total + macro.calories,
    0,
  )

  return caloriesByMacro.map(macro => ({
    macroKey: macro.macroKey,
    share: totalCalories > 0 ? macro.calories / totalCalories : 0,
  }))
}
