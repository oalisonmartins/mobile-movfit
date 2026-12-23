import { addDays, isSameMonth } from "date-fns"
import { router } from "expo-router"
import { useState } from "react"
import { Share } from "react-native"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { formatVolume } from "@/application/helpers/units/format-volume"
import { formatWeight } from "@/application/helpers/units/format-weight"
import { WEEKLY_SUMMARY_COPY } from "@/presentation/copies/screens/weekly-summary"
import { buildWeeklyHeadline } from "@/presentation/helpers/dashboard/build-weekly-headline"
import { useWeekSummaryData } from "@/presentation/hooks/use-week-summary-data"

const DAYS_AFTER_WEEK_START = 6

export function useWeeklySummary() {
  const [weekOffset, setWeekOffset] = useState(0)
  const { weekStart, query, summary } = useWeekSummaryData(weekOffset)
  const weekEnd = addDays(weekStart, DAYS_AFTER_WEEK_START)
  const unitSystem = query.data?.unitSystem ?? "METRIC"
  const rangeLabel = WEEKLY_SUMMARY_COPY.describeRange(
    formatInTimezone(
      weekStart,
      isSameMonth(weekStart, weekEnd) ? "d" : "d 'de' MMMM",
    ),
    formatInTimezone(weekEnd, "d 'de' MMMM"),
  )

  const headline = summary
    ? buildWeeklyHeadline([
        {
          label: WEEKLY_SUMMARY_COPY.areas.workout,
          isOnTrack: summary.workout.isOnTrack,
        },
        {
          label: WEEKLY_SUMMARY_COPY.areas.diet,
          isOnTrack: summary.diet.isOnTrack,
        },
        {
          label: WEEKLY_SUMMARY_COPY.areas.hydration,
          isOnTrack: summary.hydration.isOnTrack,
        },
      ])
    : ""
  const details = summary
    ? `${WEEKLY_SUMMARY_COPY.describeWorkoutSentence(summary.workout.done, summary.workout.planned)} ${WEEKLY_SUMMARY_COPY.describeDietSentence(summary.diet.daysOnTarget)}`
    : ""

  const rows = summary
    ? [
        {
          key: "workout",
          area: "workout" as const,
          label: WEEKLY_SUMMARY_COPY.areas.workout,
          value: WEEKLY_SUMMARY_COPY.describeCount(
            summary.workout.done,
            summary.workout.planned,
          ),
          description: WEEKLY_SUMMARY_COPY.workoutsDone,
          bars: summary.workout.bars,
          isGoalBars: true,
          onPress: () => {
            router.navigate("/workout-plan")
          },
        },
        {
          key: "diet",
          area: "diet" as const,
          label: WEEKLY_SUMMARY_COPY.areas.diet,
          value: WEEKLY_SUMMARY_COPY.describeCount(
            summary.diet.daysOnTarget,
            summary.diet.elapsedDays,
          ),
          description: WEEKLY_SUMMARY_COPY.dietDays,
          bars: summary.diet.bars,
          isGoalBars: true,
          onPress: () => {
            router.navigate("/active-diet")
          },
        },
        {
          key: "hydration",
          area: "hydration" as const,
          label: WEEKLY_SUMMARY_COPY.areas.hydration,
          value: formatVolume(summary.hydration.average, unitSystem),
          description: WEEKLY_SUMMARY_COPY.describeHydrationAverage(
            formatVolume(summary.hydration.target, unitSystem),
          ),
          bars: summary.hydration.bars,
          isGoalBars: true,
          onPress: () => {
            router.push("/hydration")
          },
        },
        {
          key: "weight",
          area: "progress" as const,
          label: WEEKLY_SUMMARY_COPY.areas.weight,
          value:
            summary.weight.current !== null
              ? formatWeight(summary.weight.current, unitSystem)
              : WEEKLY_SUMMARY_COPY.noWeight,
          description:
            summary.weight.current === null
              ? WEEKLY_SUMMARY_COPY.noWeightDescription
              : summary.weight.delta !== null
                ? WEEKLY_SUMMARY_COPY.describeWeightDelta(
                    `${summary.weight.delta > 0 ? "+" : summary.weight.delta < 0 ? "−" : ""}${formatWeight(Math.abs(summary.weight.delta), unitSystem)}`,
                  )
                : WEEKLY_SUMMARY_COPY.noWeightDelta,
          bars: summary.weight.bars,
          isGoalBars: false,
          onPress: () => {
            router.navigate("/progress")
          },
        },
      ]
    : []

  async function share() {
    await Share.share({
      message: WEEKLY_SUMMARY_COPY.describeShare(headline, details),
    })
  }

  return {
    isPending: query.isPending,
    error: query.error,
    rangeLabel,
    canGoToNextWeek: weekOffset > 0,
    headline,
    details,
    rows,
    onBack: () => {
      router.back()
    },
    onShare: share,
    onPreviousWeek: () => {
      setWeekOffset(current => {
        return current + 1
      })
    },
    onNextWeek: () => {
      setWeekOffset(current => {
        return Math.max(current - 1, 0)
      })
    },
    onRetry: () => {
      return query.refetch()
    },
  }
}

export type UseWeeklySummaryReturn = ReturnType<typeof useWeeklySummary>
