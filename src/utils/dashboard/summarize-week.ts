import { isAfter } from "date-fns"
import type { WeekDay } from "@/enums/workout"
import { WEEK_DAYS } from "@/enums/workout"
import type { WeeklySummary, WeeklySummaryGoal } from "@/types/weekly-summary"
import type { WorkoutSession } from "@/types/workout-session"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { toApiDate } from "@/utils/dates/to-api-date"

const DIET_TOLERANCE = 0.1
const HYDRATION_ON_TRACK_RATIO = 0.9
const DIET_ON_TRACK_RATIO = 0.6
const PENDING_BAR = 0.15

export type WeekBar = number | null

const toRatio = (goal: WeeklySummaryGoal | null) =>
  goal && goal.target > 0 ? goal.consumed / goal.target : 0

const isDietDayOnTarget = (goal: WeeklySummaryGoal | null) => {
  if (!goal || goal.target <= 0 || goal.consumed <= 0) return false

  return Math.abs(goal.consumed / goal.target - 1) <= DIET_TOLERANCE
}

interface SummarizeWeekInput {
  summary: WeeklySummary
  workoutWeekDays: WeekDay[]
  sessions: WorkoutSession[]
}

export const summarizeWeek = ({
  summary,
  workoutWeekDays,
  sessions,
}: SummarizeWeekInput) => {
  const { days, weightHistory } = summary
  const elapsedDays = days.filter(day => !day.isFuture)
  const sessionDates = new Set(
    sessions
      .filter(session => session.completedAt !== null)
      .map(session => toApiDate(new Date(session.completedAt ?? ""))),
  )

  const workoutBars: WeekBar[] = days.map((day, index) => {
    const isWorkoutDay = workoutWeekDays.includes(WEEK_DAYS[index])

    if (sessionDates.has(day.date)) return 1
    if (day.isFuture || !isWorkoutDay) return null

    return PENDING_BAR
  })
  const workoutsDone = days.filter(day => sessionDates.has(day.date)).length
  const workoutsPlanned = workoutWeekDays.length
  const workoutsExpected = days.filter(
    (day, index) => !day.isFuture && workoutWeekDays.includes(WEEK_DAYS[index]),
  ).length

  const dietBars: WeekBar[] = days.map(day =>
    day.isFuture
      ? null
      : isDietDayOnTarget(day.calories)
        ? 1
        : Math.min(toRatio(day.calories), 0.95),
  )
  const dietDaysOnTarget = elapsedDays.filter(day =>
    isDietDayOnTarget(day.calories),
  ).length

  const hydrationBars: WeekBar[] = days.map(day =>
    day.isFuture ? null : Math.min(toRatio(day.hydration), 1),
  )
  const hydrationDays = elapsedDays.filter(day => day.hydration !== null)
  const hydrationAverage =
    hydrationDays.length > 0
      ? hydrationDays.reduce(
          (total, day) => total + (day.hydration?.consumed ?? 0),
          0,
        ) / hydrationDays.length
      : 0
  const hydrationTarget =
    hydrationDays[hydrationDays.length - 1]?.hydration?.target ?? 0

  const weekStart = parseApiDate(days[0].date)
  const sortedWeights = [...weightHistory].sort(
    (first, second) => +new Date(first.date) - +new Date(second.date),
  )
  const weekWeights = sortedWeights.filter(
    log => !isAfter(weekStart, parseApiDate(log.date)),
  )
  const previousWeights = sortedWeights.filter(log =>
    isAfter(weekStart, parseApiDate(log.date)),
  )
  const currentWeight = weekWeights[weekWeights.length - 1]?.weight ?? null
  const previousWeight =
    previousWeights[previousWeights.length - 1]?.weight ?? null
  const weightValues = weekWeights.map(log => log.weight)
  const maxWeight = Math.max(...weightValues, 0)
  const weightBars: WeekBar[] = days.map(day => {
    const log = weekWeights.find(
      weightLog => toApiDate(parseApiDate(weightLog.date)) === day.date,
    )

    return log && maxWeight > 0 ? log.weight / maxWeight : null
  })

  return {
    workout: {
      done: workoutsDone,
      planned: workoutsPlanned,
      bars: workoutBars,
      isOnTrack: workoutsDone >= workoutsExpected,
    },
    diet: {
      daysOnTarget: dietDaysOnTarget,
      elapsedDays: elapsedDays.length,
      bars: dietBars,
      isOnTrack:
        dietDaysOnTarget >= Math.ceil(elapsedDays.length * DIET_ON_TRACK_RATIO),
    },
    hydration: {
      average: hydrationAverage,
      target: hydrationTarget,
      bars: hydrationBars,
      isOnTrack:
        hydrationTarget > 0 &&
        hydrationAverage >= hydrationTarget * HYDRATION_ON_TRACK_RATIO,
    },
    weight: {
      current: currentWeight,
      delta:
        currentWeight !== null && previousWeight !== null
          ? currentWeight - previousWeight
          : null,
      bars: weightBars,
    },
  }
}
