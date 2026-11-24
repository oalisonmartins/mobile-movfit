import { useEffect } from "react"
import { GOAL_CHANGES_COPY } from "@/copies/notifications/goal-changes"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { receiveNotificationOnce } from "@/utils/notifications/receive-notification-once"
import { formatVolume } from "@/utils/units/format-volume"

export const useClimateHydrationGoalNotification = (isEnabled: boolean) => {
  const today = toApiDate(nowInTimezone())
  const progress = useHydrationProgress(today)

  const climateExtra = progress.data?.goalBreakdown?.climate ?? 0
  const targetConsumption = progress.data?.targetConsumption
  const unitSystem = progress.data?.unitSystem

  useEffect(() => {
    if (
      !isEnabled ||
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
  }, [isEnabled, climateExtra, targetConsumption, unitSystem, today])
}
