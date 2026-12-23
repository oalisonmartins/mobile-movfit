import { useEffect } from "react"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { receiveNotificationOnce } from "@/application/helpers/notifications/receive-notification-once"
import { formatVolume } from "@/application/helpers/units/format-volume"
import { useGetHydrationProgress } from "@/application/hooks/data/hydration/use-get-hydration-progress"
import { GOAL_CHANGES_COPY } from "@/presentation/copies/notifications/goal-changes"

export function useClimateHydrationGoalNotification() {
  const today = toApiDate(nowInTimezone())
  const progress = useGetHydrationProgress(today)

  const climateExtra = progress.data?.goalBreakdown?.climate ?? 0
  const targetConsumption = progress.data?.targetConsumption
  const unitSystem = progress.data?.unitSystem

  useEffect(() => {
    if (
      climateExtra <= 0 ||
      targetConsumption === undefined ||
      unitSystem === undefined
    ) {
      return
    }

    receiveNotificationOnce({
      sourceId: `climate-hydration-goal-${today}`,
      type: "hydration",
      message: GOAL_CHANGES_COPY.describeClimateHydrationGoal(
        formatVolume(targetConsumption, unitSystem),
      ),
    })
  }, [climateExtra, targetConsumption, unitSystem, today])
}
