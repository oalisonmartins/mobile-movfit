export interface CustomMealType {
  id: string
  name: string
  defaultTime: string
}

export interface MealTypeOption extends CustomMealType {
  isCustom: boolean
}
