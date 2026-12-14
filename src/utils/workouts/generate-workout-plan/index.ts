import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import {
  LARGE_MUSCLE_REST_IN_SECONDS,
  LARGE_MUSCLES,
  MAX_SETS_PER_EXERCISE,
  MIN_SETS_PER_MUSCLE_DAY,
  REPS_IN_RESERVE_BY_EXPERIENCE,
  REPS_OFFSET_BY_GOAL,
  REST_JITTER_IN_SECONDS,
  SET_DURATION_IN_SECONDS,
  SMALL_MUSCLE_REST_IN_SECONDS,
  SPLIT_BY_DAYS_PER_WEEK,
  SPLIT_DAY_MUSCLES,
  type SplitDayType,
} from "@/constants/workout-generator"
import { DEFAULT_REPS_RANGE_BY_EXPERIENCE } from "@/constants/workout-templates"
import { type EmphasizedMuscle, WEEK_DAYS } from "@/domain/enums/workout"
import type { Exercise } from "@/domain/types/exercise"
import type { DayDraft, ExerciseDraft } from "@/domain/types/workout-draft"
import { createSeededRandom } from "@/utils/numbers/create-seeded-random"
import { createExerciseDraftFromCatalog } from "@/utils/workouts/create-exercise-draft-from-catalog"
import { getWeeklySetsTarget } from "./get-weekly-sets-target"
import { pickWorkoutWeekDays } from "./pick-workout-week-days"
import type { GenerateWorkoutPlanInput } from "./types"

interface MuscleSlot {
  muscle: EmphasizedMuscle
  sets: number
}

interface PlannedDay {
  type: SplitDayType
  slots: MuscleSlot[]
}

const VARIATION_STEPS = [-1, 0, 1]

// shortcut: plan uniqueness is probabilistic (seeded by user + generation time), not checked server-side; move to a backend hash if the rule becomes contractual.
export const generateWorkoutPlan = ({
  seed,
  goal,
  preference,
  rejectedExerciseIds,
  catalog,
  unitSystem,
  dayLabels,
}: GenerateWorkoutPlanInput): DayDraft[] => {
  const random = createSeededRandom(seed)
  const pickStep = () =>
    VARIATION_STEPS[Math.floor(random() * VARIATION_STEPS.length)] ?? 0
  const shuffle = <Item>(items: Item[]) => {
    const shuffled = [...items]

    for (let index = shuffled.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(random() * (index + 1))
      const current = shuffled[index]
      const swap = shuffled[swapIndex]

      if (current === undefined || swap === undefined) continue

      shuffled[index] = swap
      shuffled[swapIndex] = current
    }

    return shuffled
  }

  const { experienceLevel, emphasizedMuscles } = preference
  const weekDays = pickWorkoutWeekDays(preference)
  const split = SPLIT_BY_DAYS_PER_WEEK[weekDays.length] ?? []
  const restInSecondsOf = (muscle: EmphasizedMuscle) =>
    LARGE_MUSCLES.includes(muscle)
      ? LARGE_MUSCLE_REST_IN_SECONDS
      : SMALL_MUSCLE_REST_IN_SECONDS
  const durationOf = (slots: MuscleSlot[]) =>
    slots.reduce(
      (total, slot) =>
        total +
        slot.sets * (SET_DURATION_IN_SECONDS + restInSecondsOf(slot.muscle)),
      0,
    )

  const musclesByDay = split.map(type => {
    const { muscles, optionalMuscles } = SPLIT_DAY_MUSCLES[type]
    const dayMuscles = [
      ...muscles,
      ...optionalMuscles.filter(muscle => emphasizedMuscles.includes(muscle)),
    ]

    return [
      ...dayMuscles.filter(muscle => emphasizedMuscles.includes(muscle)),
      ...dayMuscles.filter(muscle => !emphasizedMuscles.includes(muscle)),
    ]
  })

  const plannedDays: PlannedDay[] = split.map((type, dayIndex) => ({
    type,
    slots: (musclesByDay[dayIndex] ?? []).map(muscle => ({ muscle, sets: 0 })),
  }))

  const trainedMuscles = [...new Set(musclesByDay.flat())]

  for (const muscle of trainedMuscles) {
    const daysWithMuscle = shuffle(
      plannedDays.filter(day => day.slots.some(slot => slot.muscle === muscle)),
    )
    const weeklyTarget = getWeeklySetsTarget(muscle, preference)
    const baseSets = Math.floor(weeklyTarget / daysWithMuscle.length)
    const remainder = weeklyTarget % daysWithMuscle.length

    daysWithMuscle.forEach((day, index) => {
      const slot = day.slots.find(current => current.muscle === muscle)

      if (slot) slot.sets = baseSets + (index < remainder ? 1 : 0)
    })
  }

  for (const day of plannedDays) {
    while (durationOf(day.slots) > preference.availableTimePerDayInSeconds) {
      const reducible = day.slots.reduce<MuscleSlot | undefined>(
        (largest, slot) =>
          slot.sets > MIN_SETS_PER_MUSCLE_DAY &&
          (!largest || slot.sets >= largest.sets)
            ? slot
            : largest,
        undefined,
      )

      if (reducible) {
        reducible.sets--
        continue
      }

      if (day.slots.length <= 1) break

      day.slots.pop()
    }
  }

  const usedExerciseIds = new Set<string>()
  const baseRepsRange = DEFAULT_REPS_RANGE_BY_EXPERIENCE[experienceLevel]
  const repsOffset = REPS_OFFSET_BY_GOAL[goal]
  const repsInReserve = String(REPS_IN_RESERVE_BY_EXPERIENCE[experienceLevel])

  const pickExercises = (muscle: EmphasizedMuscle, count: number) => {
    const candidates = shuffle(
      catalog.filter(
        exercise =>
          exercise.primaryMuscle === muscle &&
          !rejectedExerciseIds.includes(exercise.id),
      ),
    )
    const unused = candidates.filter(
      exercise => !usedExerciseIds.has(exercise.id),
    )
    const used = candidates.filter(exercise => usedExerciseIds.has(exercise.id))
    const picked = [...unused, ...used].slice(0, count)

    for (const exercise of picked) usedExerciseIds.add(exercise.id)

    return picked
  }

  const toExerciseDrafts = ({ muscle, sets }: MuscleSlot) => {
    const exercises: Exercise[] = pickExercises(
      muscle,
      Math.ceil(sets / MAX_SETS_PER_EXERCISE),
    )

    return exercises.map<ExerciseDraft>((exercise, index) => {
      const exerciseSets =
        Math.floor(sets / exercises.length) +
        (index < sets % exercises.length ? 1 : 0)
      const repsShift = repsOffset + pickStep()
      const rest = restInSecondsOf(muscle) + pickStep() * REST_JITTER_IN_SECONDS

      return {
        ...createExerciseDraftFromCatalog(
          exercise,
          {
            minReps: baseRepsRange.minReps + repsShift,
            maxReps: baseRepsRange.maxReps + repsShift,
          },
          unitSystem,
        ),
        setTypeIds: Array.from(
          { length: exerciseSets },
          () => DEFAULT_SET_TYPE_ID,
        ),
        rest: String(rest),
        repsInReserve,
      }
    })
  }

  const typeCounts = new Map<SplitDayType, number>()
  const draftsByWeekDay = new Map(
    plannedDays.map((day, dayIndex) => {
      const largeSlots = day.slots.filter(slot =>
        LARGE_MUSCLES.includes(slot.muscle),
      )
      const smallSlots = shuffle(
        day.slots.filter(slot => !LARGE_MUSCLES.includes(slot.muscle)),
      )
      const exercises = [...largeSlots, ...smallSlots].flatMap(toExerciseDrafts)
      const occurrence = (typeCounts.get(day.type) ?? 0) + 1
      const isRepeated = split.filter(type => type === day.type).length > 1

      typeCounts.set(day.type, occurrence)

      return [
        weekDays[dayIndex],
        {
          name: isRepeated
            ? `${dayLabels[day.type]} ${occurrence}`
            : dayLabels[day.type],
          minutes: String(
            Math.max(
              1,
              Math.min(
                Math.ceil(durationOf(day.slots) / 60),
                Math.floor(preference.availableTimePerDayInSeconds / 60),
              ),
            ),
          ),
          exercises,
        },
      ]
    }),
  )

  return WEEK_DAYS.map(weekDay => {
    const draft = draftsByWeekDay.get(weekDay)

    return draft && draft.exercises.length > 0
      ? { weekDay, isRest: false, ...draft }
      : { weekDay, isRest: true, name: "", minutes: "0", exercises: [] }
  })
}
