import { isAfter } from "date-fns"
import { parseApiDate } from "@/application/helpers/dates/parse-api-date"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import {
  DIET_ON_TRACK_RATIO,
  HYDRATION_ON_TRACK_RATIO,
  PENDING_BAR,
} from "@/presentation/constants/dashboard/week"
import { WEEK_DAYS } from "@/shared/enums/week-day"
import { isDietDayOnTarget } from "./is-diet-day-on-target"
import { toRatio } from "./to-ratio"
import { SummarizeWeekInput, WeekBar } from "./types"

export function summarizeWeek({
  summary,
  workoutWeekDays,
  sessions,
}: SummarizeWeekInput) {
  const { days, weightHistory } = summary

  const elapsedDays = days.filter(day => {
    return !day.isFuture
  })
  const sessionDates = new Set(
    sessions
      .filter(session => {
        return session.completedAt !== null
      })
      .map(session => {
        return toApiDate(new Date(session.completedAt ?? ""))
      }),
  )

  const workoutBars: WeekBar[] = days.map((day, index) => {
    const isWorkoutDay = workoutWeekDays.includes(WEEK_DAYS[index])

    if (sessionDates.has(day.date)) {
      return 1
    } else if (day.isFuture || !isWorkoutDay) {
      return null
    }

    return PENDING_BAR
  })

  const doneWorkouts = days.filter(day => {
    return sessionDates.has(day.date)
  }).length
  const plannedWorkouts = workoutWeekDays.length
  const expectedWorkouts = days.filter((day, index) => {
    return !day.isFuture && workoutWeekDays.includes(WEEK_DAYS[index])
  }).length

  const dietBars: WeekBar[] = days.map(day => {
    if (day.isFuture) {
      return null
    } else if (isDietDayOnTarget(day.calories)) {
      return 1
    }

    return Math.min(toRatio(day.calories), 0.95)
  })

  const dietDaysOnTarget = elapsedDays.filter(day => {
    return isDietDayOnTarget(day.calories)
  }).length

  const hydrationBars: WeekBar[] = days.map(day => {
    if (day.isFuture) {
      return null
    }

    return Math.min(toRatio(day.hydration), 1)
  })

  const hydrationDays = elapsedDays.filter(day => {
    return day.hydration !== null
  })
  // biome-ignore format: ternário legível
  const hydrationAverage = hydrationDays.length > 0
    ? hydrationDays.reduce((total, day) => {
      return total + (day.hydration?.consumed ?? 0)
    }, 0) / hydrationDays.length
    : 0
  const hydrationTarget =
    hydrationDays[hydrationDays.length - 1]?.hydration?.target ?? 0

  const startWeek = parseApiDate(days[0].date)

  const sortedWeights = [...weightHistory].sort((a, b) => {
    return Number(new Date(a.date)) - Number(new Date(b.date))
  })
  const weekWeightLogs = sortedWeights.filter(weightLog => {
    return !isAfter(startWeek, parseApiDate(weightLog.date))
  })
  const previousWeightLogs = sortedWeights.filter(weightLog => {
    return isAfter(startWeek, parseApiDate(weightLog.date))
  })

  const currentWeightInKg =
    weekWeightLogs[weekWeightLogs.length - 1]?.weight ?? null
  const previousWeightInKg =
    previousWeightLogs[previousWeightLogs.length - 1]?.weight ?? null

  const weightLogValues = weekWeightLogs.map(weightLog => {
    return weightLog.weight
  })
  const maxWeightInKg = Math.max(...weightLogValues, 0)

  const weightBars: WeekBar[] = days.map(day => {
    const weightLog = weekWeightLogs.find(weightLog => {
      return toApiDate(parseApiDate(weightLog.date)) === day.date
    })

    if (weightLog && maxWeightInKg > 0) {
      return weightLog.weight / maxWeightInKg
    }

    return null
  })

  const isWorkoutOnTrack = doneWorkouts >= expectedWorkouts
  const isDietOnTrack =
    dietDaysOnTarget >= Math.ceil(elapsedDays.length * DIET_ON_TRACK_RATIO)
  const isHydrationOnTrack =
    hydrationTarget > 0 &&
    hydrationAverage >= hydrationTarget * HYDRATION_ON_TRACK_RATIO

  // biome-ignore format: ternário legível
  const deltaWeekWeightInKg =
    currentWeightInKg !== null && previousWeightInKg !== null
      ? currentWeightInKg - previousWeightInKg
      : null

  return {
    workout: {
      done: doneWorkouts,
      planned: plannedWorkouts,
      bars: workoutBars,
      isOnTrack: isWorkoutOnTrack,
    },
    diet: {
      daysOnTarget: dietDaysOnTarget,
      elapsedDays: elapsedDays.length,
      bars: dietBars,
      isOnTrack: isDietOnTrack,
    },
    hydration: {
      average: hydrationAverage,
      target: hydrationTarget,
      bars: hydrationBars,
      isOnTrack: isHydrationOnTrack,
    },
    weight: {
      current: currentWeightInKg,
      delta: deltaWeekWeightInKg,
      bars: weightBars,
    },
  }
}
