import { CALORIES_PER_GRAM, MACRO_KEYS } from "@/constants/nutrients"
import { MacroGrams } from "./types"

export const getMacroCalorieShares = (macroGrams: MacroGrams) => {
  const caloriesByMacro = MACRO_KEYS.map(macroKey => ({
    macroKey,
    calories: Math.max(macroGrams[macroKey], 0) * CALORIES_PER_GRAM[macroKey],
  }))

  const totalCalories = caloriesByMacro.reduce((total, macro) => {
    return total + macro.calories
  }, 0)

  return caloriesByMacro.map(macro => {
    // biome-ignore format: ternário legível
    const share = totalCalories > 0
      ? macro.calories / totalCalories
      : 0

    return {
      macroKey: macro.macroKey,
      share,
    }
  })
}
