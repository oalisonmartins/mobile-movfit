// Tipos espelhados manualmente dos DTOs/presenters do backend (NestJS).
// Datas chegam como string ISO; campos @db.Date vêm como "YYYY-MM-DDT00:00:00.000Z".

/* ───────────── Enums (prisma/schema.prisma) ───────────── */

export const BIOLOGICAL_SEXES = ["MALE", "FEMALE"] as const
export type BiologicalSex = (typeof BIOLOGICAL_SEXES)[number]

export const ACTIVITY_LEVELS = [
  "SEDENTARY",
  "LIGHTLY_ACTIVE",
  "MODERATELY_ACTIVE",
  "VERY_ACTIVE",
  "EXTREMELY_ACTIVE",
] as const
export type ActivityLevel = (typeof ACTIVITY_LEVELS)[number]

export const UNIT_SYSTEMS = ["METRIC", "IMPERIAL"] as const
export type UnitSystem = (typeof UNIT_SYSTEMS)[number]

export const DIET_GOALS = ["BULKING", "CUTTING", "WEIGHT_LOSS", "MAINTENANCE"] as const
export type DietGoal = (typeof DIET_GOALS)[number]

export const GENERATION_TYPES = ["MANUAL", "AUTO"] as const
export type GenerationType = (typeof GENERATION_TYPES)[number]

export const DIET_TYPES = [
  "STANDARD",
  "VEGETARIAN",
  "VEGAN",
  "PESCATARIAN",
  "KETO",
  "LOW_CARB",
  "MEDITERRANEAN",
] as const
export type DietType = (typeof DIET_TYPES)[number]

export const WORKOUT_GOALS = ["HYPERTROPHY", "CUTTING", "FAT_LOSS"] as const
export type WorkoutGoal = (typeof WORKOUT_GOALS)[number]

export const EXPERIENCE_LEVELS = ["BEGINNER", "INTERMEDIATE", "ADVANCED"] as const
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number]

export const SESSIONS_DURATIONS = ["SHORT", "MEDIUM", "LONG"] as const
export type SessionsDuration = (typeof SESSIONS_DURATIONS)[number]

export const EMPHASIZED_MUSCLES = [
  "CHEST",
  "BACK",
  "SHOULDERS",
  "BICEPS",
  "TRICEPS",
  "FOREARMS",
  "CORE",
  "GLUTES",
  "QUADRICEPS",
  "HAMSTRINGS",
  "CALVES",
  "LOWER_BACK",
] as const
export type EmphasizedMuscle = (typeof EMPHASIZED_MUSCLES)[number]

export const WEEK_DAYS = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"] as const
export type WeekDay = (typeof WEEK_DAYS)[number]

export type FoodSource = "OPENFOODFACTS" | "TACO" | "USDA"

/* ───────────── Auth ───────────── */

export interface Tokens {
  accessToken: string
  refreshToken: string
}

export interface SigninInput {
  email: string
  password: string
}

export interface SignupInput extends SigninInput {
  name: string
}

/** Formato de erro do HttpExceptionFilter */
export interface ApiErrorBody {
  error: string
  status: number
  message: string
  code: string
}

/* ───────────── Onboarding ───────────── */

export interface StepStatus {
  isCompleted: boolean
  isOptional: boolean
}

export interface OnboardingStatus {
  totalSteps: number
  totalCompletedSteps: number
  totalRemainingSteps: number
  isOnboardingCompleted: boolean
  statusByStep: {
    profile: StepStatus
    dietPreference: StepStatus
    workoutPreference: StepStatus
    bodyMeasurement: StepStatus
  }
}

export interface CompleteOnboardingInput {
  profile: CreateProfileInput
  dietPreference: CreateDietPreferenceInput
  workoutPreference: CreateWorkoutPreferenceInput
  bodyMeasurement?: CreateBodyMeasurementLogInput
}

/* ───────────── Perfil / usuário ───────────── */

export interface Profile {
  id: string
  activityLevel: ActivityLevel
  unitSystem: UnitSystem
  timezone: string
  biologicalSex: BiologicalSex
  birthDate: string
  heightInCm: number
  targetWeightInKg: number | null
  currentWeightInKg: number
  /** "pt" | "en" | "fr" — chave dos nomes de alimentos */
  language: string
  locale: string
}

export interface CreateProfileInput {
  activityLevel: ActivityLevel
  biologicalSex: BiologicalSex
  /** "YYYY-MM-DD" */
  birthDate: string
  currentWeightInKg: number
  heightInCm: number
  targetWeightInKg?: number
  timezone: string
  language: string
  locale: string
  unitSystem: UnitSystem
}

export type UpdateProfileInput = Partial<CreateProfileInput>

export interface DietPreference {
  id: string
  goal: DietGoal
  allergies: string[]
  dietType: DietType
  mealsPerDay: number
  restrictions: string[]
  generationType: GenerationType
}

export interface CreateDietPreferenceInput {
  dietType: DietType
  generationType: GenerationType
  goal: DietGoal
  mealsPerDay: number
  restrictions?: string[]
  allergies?: string[]
}

export type UpdateDietPreferenceInput = Partial<CreateDietPreferenceInput>

export interface WorkoutPreference {
  id: string
  experienceLevel: ExperienceLevel
  sessionsDuration: SessionsDuration
  emphasizedMuscles: EmphasizedMuscle[]
  availableDaysPerWeek: number
  availableTimePerDayInSeconds: number
  goal: WorkoutGoal
}

export interface CreateWorkoutPreferenceInput {
  availableDaysPerWeek: number
  availableTimePerDayInSeconds: number
  emphasizedMuscles?: EmphasizedMuscle[]
  experienceLevel: ExperienceLevel
  goal: WorkoutGoal
  sessionsDuration: SessionsDuration
}

export interface User {
  id: string
  email: string
  name: string
  profile: Profile
  workoutPreference: WorkoutPreference
  dietPreference: DietPreference
}

/* ───────────── Dieta / alimentos / nutrição ───────────── */

export interface DietMacros {
  totalCalories: number
  totalProteinsInGrams: number
  totalCarbohydratesInGrams: number
  totalFatsInGrams: number
  totalFibersInGrams: number
  totalAddedSugarsInGrams: number
  totalSugarsInGrams: number
}

export interface Diet {
  id: string
  name: string | null
  goal: DietGoal
  isActive: boolean
  macros: DietMacros
}

export interface DietMealFood {
  foodId: string
  name: string
  amountInGrams: number
  calories: number
  proteinsInGrams: number
  carbohydratesInGrams: number
  fatsInGrams: number
}

export interface DietMeal {
  id: string
  name: string
  scheduledTimeInSeconds: number
  foods: DietMealFood[]
}

export interface ActiveDiet extends Diet {
  meals: DietMeal[]
}

export interface CreateDietInput {
  name?: string
  goal: DietGoal
  meals: {
    name: string
    scheduledTimeInSeconds: number
    foods: { foodId: string; amountInGrams: number }[]
  }[]
}

export interface Food {
  id: string
  name: string
  barcode: string | null
  brand: string | null
  source: FoodSource
  coverImageUrl: string | null
  nutriScore: string | null
  macros: {
    caloriesPer100g: number
    proteinsPer100g: number
    carbsPer100g: number
    fibersPer100g: number
    addedSugarsPer100g: number
    totalSugarsPer100g: number
  }
}

export interface AddNutritionEntryInput {
  consumedAt: string
  amountConsumedInGrams: number
  foodId: string
  mealId?: string
  dietId?: string
}

export interface NutritionEntry {
  id: string
  date: string
  dietId: string
  mealId: string
  amountConsumedInGrams: number
  macros: {
    calories: number
    carbohydratesInGrams: number | null
    fatsInGrams: number | null
    proteinsInGrams: number | null
    fibersInGrams: number | null
    addedSugarsInGrams: number | null
    totalSugarsInGrams: number | null
  }
  food: { id: string; name: string }
}

export type NutritionProgressKey =
  | "calories"
  | "proteins"
  | "carbohydrates"
  | "fats"
  | "fibers"
  | "added_sugars"
  | "total_sugars"

export interface NutritionProgressItem {
  key: NutritionProgressKey
  label: string
  unit: string
  target: number
  consumed: number
  /** 0–100 */
  progress: number
}

/* ───────────── Hidratação ───────────── */

export interface HydrationEntry {
  id: string
  userId: string
  hydrationLogId: string
  amountConsumedInMl: number
  consumedAt: string
}

export interface HydrationLog {
  id: string
  userId: string
  date: string
  targetConsumptionInMl: number
  totalConsumedInMl: number
}

export interface HydrationLogWithEntries extends HydrationLog {
  hydrationEntries: HydrationEntry[]
}

export interface HydrationProgress {
  id: string
  date: string
  targetConsumptionInMl: number
  /** inPercentage: 0–1 */
  totalRemaining: { inMl: number; inPercentage: number }
  totalConsumed: { inMl: number; inPercentage: number }
}

/* ───────────── Peso ───────────── */

export interface WeightLog {
  id: string
  date: string
  weightInKg: number
}

export interface WeightEvolution {
  totalLogs: number
  summary: {
    initialWeightInKg: number
    currentWeightInKg: number
    differenceInKg: number
    differenceInPercentage: number
  } | null
  /** do mais antigo para o mais recente */
  history: WeightLog[]
}

/* ───────────── Medidas corporais ───────────── */

export interface BodyMeasurement {
  id: string
  muscle: EmphasizedMuscle
  valueInCm: number
}

export interface BodyMeasurementLog {
  id: string
  userId: string
  date: string
  totalMeasurements: number
  measurements: BodyMeasurement[]
}

export interface CreateBodyMeasurementLogInput {
  date?: string
  measurements?: { muscle: EmphasizedMuscle; valueInCm: number }[]
}

export interface SuggestedMuscles {
  suggestedMuscles: EmphasizedMuscle[]
  availableMuscles: EmphasizedMuscle[]
}

export interface MuscleEvolution {
  muscle: EmphasizedMuscle
  totalMeasurements: number
  summary: {
    initialValueInCm: number
    currentValueInCm: number
    differenceInCm: number
    differenceInPercentage: number
  } | null
  history: { id: string; date: string; valueInCm: number }[]
}

export interface BodyMeasurementEvolution {
  totalMuscles: number
  muscles: MuscleEvolution[]
}

/* ───────────── Treino ───────────── */

export interface WorkoutExercise {
  id: string
  name: string
  order: number
  reps: number
  sets: number
  restTimeInSeconds: number
}

export interface WorkoutDay {
  id: string
  name: string
  isRest: boolean
  estimatedDurationInSeconds: number
  coverImageUrl: string | null
  weekDay: WeekDay
  exercises: WorkoutExercise[]
}

export interface WorkoutPlan {
  id: string
  name: string
  goal: WorkoutGoal
  createdAt: string
  updatedAt: string
  workoutDays: WorkoutDay[]
}

export interface CreateWorkoutPlanInput {
  name: string
  goal: WorkoutGoal
  workoutDays: {
    name: string
    isRest: boolean
    estimatedDurationInSeconds: number
    weekDay: WeekDay
    exercises: { name: string; order: number; reps: number; sets: number; restTimeInSeconds: number }[]
  }[]
}

/* ───────────── TODO(api): sem endpoint no backend ───────────── */

export interface WorkoutStreak {
  currentStreakInDays: number
  bestStreakInDays: number
  /** Segunda → domingo da semana atual */
  week: boolean[]
}

export interface WorkoutHistoryItem {
  id: string
  name: string
  finishedAt: string
  durationInSeconds: number
  completedSets: number
  totalSets: number
}

export type Billing = "monthly" | "annual"

export interface SubscriptionPlan {
  id: string
  name: string
  tagline: string
  price: Record<Billing, number>
  badge: string | null
  features: string[]
}

export interface Subscription {
  currentPlanId: string
  plans: SubscriptionPlan[]
}

export interface AppNotification {
  id: string
  type: "weight" | "water" | "workout"
  message: string
  receivedAt: string
  read: boolean
}
