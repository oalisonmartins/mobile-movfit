import { addDays, isSameMonth } from "date-fns"
import { router } from "expo-router"
import { useState } from "react"
import { Share } from "react-native"
import { WEEKLY_SUMMARY_COPY } from "@/presentation/copies/screens/weekly-summary"
import { useWeekSummaryData } from "@/presentation/hooks/use-week-summary-data"
import { buildWeeklyHeadline } from "@/utils/dashboard/build-weekly-headline"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { formatVolume } from "@/utils/units/format-volume"
import { formatWeight } from "@/utils/units/format-weight"

const DAYS_AFTER_WEEK_START = 6

const useWeeklySummary = () => {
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
          onPress: () => router.navigate("/workout"),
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
          onPress: () => router.navigate("/diet"),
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
          onPress: () => router.push("/hydration"),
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
          onPress: () => router.navigate("/progress"),
        },
      ]
    : []

  const share = async () => {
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
    onBack: () => router.back(),
    onShare: share,
    onPreviousWeek: () => setWeekOffset(current => current + 1),
    onNextWeek: () => setWeekOffset(current => Math.max(current - 1, 0)),
    onRetry: () => query.refetch(),
  }
}

export type WeeklySummaryState = ReturnType<typeof useWeeklySummary>

export default useWeeklySummary
