import { WEEKLY_SETS_RANGE } from "@/constants/workout-volume"
import { exercisesMock } from "@/infrastructure/http/api/mocks/exercises"
import { WORKOUT_GENERATION_COPY } from "@/presentation/copies/screens/workout-generation"
import { countWorkingSets } from "@/utils/workouts/count-working-sets"
import { suggestPlanExercises } from "@/utils/workouts/suggest-plan-exercises"
import { generateWorkoutPlan } from "."
import type { GenerateWorkoutPlanInput } from "./types"

const baseInput: GenerateWorkoutPlanInput = {
  seed: "user-a:2026-12-14T10:00:00.000Z",
  goal: "GAIN_MUSCLE",
  preference: {
    experienceLevel: "INTERMEDIATE",
    emphasizedMuscles: ["CHEST"],
    availableDaysPerWeek: 4,
    availableWeekDays: ["MONDAY", "TUESDAY", "THURSDAY", "FRIDAY"],
    availableTimePerDayInSeconds: 3600,
  },
  rejectedExerciseIds: ["mock-supino-reto"],
  catalog: exercisesMock,
  unitSystem: "METRIC",
  dayLabels: WORKOUT_GENERATION_COPY.splitDays,
}

function withoutKeys(input: GenerateWorkoutPlanInput) {
  return JSON.stringify(
    generateWorkoutPlan(input).map(day => ({
      ...day,
      exercises: day.exercises.map(({ key: _key, ...exercise }) => exercise),
    })),
  )
}

const plan = generateWorkoutPlan(baseInput)
const workoutDays = plan.filter(day => !day.isRest)
const exercises = workoutDays.flatMap(day => day.exercises)
const weeklySets = new Map<string, number>()

for (const exercise of exercises) {
  if (!exercise.primaryMuscle) {
    continue
  }

  weeklySets.set(
    exercise.primaryMuscle,
    (weeklySets.get(exercise.primaryMuscle) ?? 0) +
      countWorkingSets(exercise.setTypeIds),
  )
}

const firstSignature = withoutKeys(baseInput)
const secondSignature = withoutKeys(baseInput)

console.assert(
  firstSignature === secondSignature,
  "same seed must generate the same plan",
)
console.assert(
  withoutKeys(baseInput) !==
    withoutKeys({ ...baseInput, seed: "user-b:2026-12-14T10:00:00.000Z" }),
  "different users must get different plans",
)
console.assert(
  workoutDays.map(day => day.weekDay).join() ===
    "MONDAY,TUESDAY,THURSDAY,FRIDAY",
  "uses the available week days",
)
console.assert(
  !exercises.some(exercise => exercise.exerciseId === "mock-supino-reto"),
  "rejected exercises are never generated",
)
console.assert(
  [...weeklySets.values()].every(sets => sets <= WEEKLY_SETS_RANGE.max),
  "weekly sets never exceed the evidence-based maximum",
)
console.assert(
  (weeklySets.get("CHEST") ?? 0) >= WEEKLY_SETS_RANGE.min,
  "emphasized muscle reaches the minimum effective volume",
)
console.assert(
  workoutDays.every(day => Number(day.minutes) <= 60),
  "sessions fit the available time",
)

let collisions = 0
const seen = new Set<string>()

for (let index = 0; index < 500; index++) {
  const signature = withoutKeys({ ...baseInput, seed: `user-${index}` })

  if (seen.has(signature)) {
    collisions++
  }

  seen.add(signature)
}

console.assert(collisions === 0, `found ${collisions} identical plans`)
console.log("generate-workout-plan checks done", { collisions })

const editedPlan = plan.map(day =>
  day.weekDay === "MONDAY"
    ? { ...day, exercises: day.exercises.slice(0, 2) }
    : day,
)

const suggestions = suggestPlanExercises({
  days: editedPlan,
  weekDay: "MONDAY",
  preference: baseInput.preference,
  rejectedExerciseIds: ["mock-supino-inclinado"],
  catalog: exercisesMock,
})

console.assert(suggestions.length > 0, "edited plan gets suggestions")
console.assert(
  suggestions.every(
    suggestion =>
      suggestion.exercise.id !== "mock-supino-inclinado" &&
      suggestion.weeklySets < suggestion.targetSets,
  ),
  "suggestions skip rejected exercises and only fill volume gaps",
)
console.log("suggest-plan-exercises checks done", suggestions.length)

const advancedPlan = generateWorkoutPlan({
  ...baseInput,
  rejectedExerciseIds: [],
  preference: {
    experienceLevel: "ADVANCED",
    emphasizedMuscles: [],
    availableDaysPerWeek: 3,
    availableWeekDays: [],
    availableTimePerDayInSeconds: 7200,
  },
})

const advancedWeeklySets = new Map<string, number>()

for (const exercise of advancedPlan.flatMap(day => day.exercises)) {
  if (!exercise.primaryMuscle) {
    continue
  }

  advancedWeeklySets.set(
    exercise.primaryMuscle,
    (advancedWeeklySets.get(exercise.primaryMuscle) ?? 0) +
      countWorkingSets(exercise.setTypeIds),
  )
}

console.assert(
  [...advancedWeeklySets.values()].every(sets => sets >= WEEKLY_SETS_RANGE.min),
  `time trimming keeps every muscle at the minimum volume: ${JSON.stringify([...advancedWeeklySets])}`,
)
console.log("advanced trimming checks done")
