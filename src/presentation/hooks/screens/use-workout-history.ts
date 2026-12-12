import { addMonths, subMonths } from "date-fns"
import { router } from "expo-router"
import { useState } from "react"
import { WEEK_DAY_SHORT_LABELS } from "@/constants/labels"
import { WEEK_DAYS } from "@/domain/enums/workout"
import { WORKOUT_HISTORY_COPY } from "@/presentation/copies/screens/workout-history"
import { useSetTypeOptions } from "@/presentation/hooks/use-set-type-options"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useWorkoutHistory as useWorkoutHistorySessions } from "@/presentation/hooks/use-workout-history"
import { capitalize } from "@/utils/capitalize"
import { buildMonthCalendar } from "@/utils/dates/build-month-calendar"
import { formatDurationFromSeconds } from "@/utils/dates/format-duration-from-seconds"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { detectSessionRecords } from "@/utils/workouts/sessions/detect-session-records"
import { summarizeSession } from "@/utils/workouts/sessions/summarize-session"

const MONTH_FORMAT = "MMMM"
const DAY_FORMAT = "d"
const ISO_WEEK_DAY_FORMAT = "i"
const FULL_DATE_FORMAT = "d 'de' MMMM"
const MONTH_KEY_LENGTH = 7

const toMonthKey = (date: Date) => toApiDate(date).slice(0, MONTH_KEY_LENGTH)

const describeShortWeekDay = (date: Date) => {
  const weekDay =
    WEEK_DAYS[Number(formatInTimezone(date, ISO_WEEK_DAY_FORMAT)) - 1]

  return weekDay ? WEEK_DAY_SHORT_LABELS[weekDay].toLowerCase() : ""
}

const useWorkoutHistory = () => {
  const sessions = useWorkoutHistorySessions()
  const setTypeOptions = useSetTypeOptions()
  const { unitSystem } = useUnitSystem()
  const today = nowInTimezone()
  const [month, setMonth] = useState(today)

  const completedSessions = sessions
    .filter(session => session.completedAt !== null)
    .map(session => ({
      session,
      finishedAt: new Date(session.completedAt ?? session.startedAt),
    }))
  const monthSessions = completedSessions
    .filter(({ finishedAt }) => toMonthKey(finishedAt) === toMonthKey(month))
    .sort(
      (first, second) =>
        second.finishedAt.getTime() - first.finishedAt.getTime(),
    )
  const trainedDates = new Set(
    completedSessions.map(({ finishedAt }) => toApiDate(finishedAt)),
  )
  const monthLabel = capitalize(formatInTimezone(month, MONTH_FORMAT))

  return {
    isEmpty: completedSessions.length === 0,
    onBack: router.back,
    calendar: {
      title: WORKOUT_HISTORY_COPY.describeMonth(
        monthLabel,
        monthSessions.length,
      ),
      cells: buildMonthCalendar({
        month,
        trainedDates,
        today: toApiDate(today),
      }),
      canGoNext: toMonthKey(month) !== toMonthKey(today),
      onPrevious: () => setMonth(current => subMonths(current, 1)),
      onNext: () => setMonth(current => addMonths(current, 1)),
    },
    listTitle: monthLabel,
    sessions: monthSessions.map(({ session, finishedAt }, sessionIndex) => {
      const summary = summarizeSession(session, setTypeOptions)
      const records = detectSessionRecords({
        session,
        sessions,
        setTypeOptions,
        unitSystem,
      })
      const meta = WORKOUT_HISTORY_COPY.describeMeta(
        formatDurationFromSeconds(summary.durationInSeconds),
        summary.workingSetsCount,
        records.length,
      )

      return {
        key: session.id,
        dayNumber: formatInTimezone(finishedAt, DAY_FORMAT),
        weekDay: describeShortWeekDay(finishedAt),
        name: session.name,
        meta,
        accessibilityLabel: WORKOUT_HISTORY_COPY.describeSessionLabel(
          formatInTimezone(finishedAt, FULL_DATE_FORMAT),
          session.name,
          meta,
        ),
        isFirst: sessionIndex === 0,
        onPress: () =>
          router.navigate({
            pathname: "/workout/session/[id]",
            params: { id: session.id },
          }),
      }
    }),
  }
}

export type WorkoutHistoryState = ReturnType<typeof useWorkoutHistory>

export default useWorkoutHistory
