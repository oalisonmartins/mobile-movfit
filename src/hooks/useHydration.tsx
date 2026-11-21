import { router } from "expo-router"
import { useState } from "react"
import { toast } from "sonner-native"
import { DASHBOARD_QUICK_WATER_AMOUNTS } from "@/constants/hydration"
import { HYDRATION_COPY } from "@/copies/screens/hydration"
import { useCreateHydrationEntry } from "@/hooks/mutations/hydration/use-create-hydration-entry"
import { useDeleteHydrationEntry } from "@/hooks/mutations/hydration/use-delete-hydration-entry"
import { useUndoHydrationEntryDeletion } from "@/hooks/mutations/hydration/use-undo-hydration-entry-deletion"
import { useHydrationLogs } from "@/hooks/queries/hydration/use-hydration-logs"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { usePreferences } from "@/stores/preferences"
import type { HydrationEntry } from "@/types/hydration-entry"
import { formatTime } from "@/utils/dates/format-time"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatWaterAmount } from "@/utils/hydration/format-water-amount"
import { getBottleFillRatio } from "@/utils/hydration/get-bottle-fill-ratio"
import { formatVolume } from "@/utils/units/format-volume"

const useHydration = () => {
  const today = toApiDate(nowInTimezone())
  const progress = useHydrationProgress(today)
  const logs = useHydrationLogs(today, today)
  const { unitSystem: profileUnitSystem } = useUnitSystem()
  const notifications = usePreferences(state => state.notifications)
  const setNotifications = usePreferences(state => state.setNotifications)

  const { mutate: createEntry } = useCreateHydrationEntry()
  const { mutate: deleteEntry } = useDeleteHydrationEntry()
  const { mutate: undoEntryDeletion } = useUndoHydrationEntryDeletion()

  const [isCustomAmountVisible, setIsCustomAmountVisible] = useState(false)
  const [isSettingsVisible, setIsSettingsVisible] = useState(false)

  const unitSystem = progress.data?.unitSystem ?? profileUnitSystem
  const target = progress.data?.targetConsumption ?? 0
  const consumed = progress.data?.totalConsumed.amount ?? 0
  const remaining = Math.max(0, target - consumed)
  const isGoalReached = target > 0 && consumed >= target

  const formatAmount = (amount: number) =>
    formatWaterAmount({
      amount,
      unitSystem,
      litersUnit: HYDRATION_COPY.litersUnit,
    })

  const describeStatus = () => {
    if (target <= 0) return HYDRATION_COPY.noGoal
    if (isGoalReached) return HYDRATION_COPY.goalReached

    return HYDRATION_COPY.describeRemaining(formatVolume(remaining, unitSystem))
  }

  const addAmount = (amount: number) => {
    createEntry({ amount }, { onError: error => toast.error(error.message) })
  }

  const removeEntry = (hydrationEntry: HydrationEntry) => {
    deleteEntry(
      { hydrationEntry },
      {
        onSuccess: () =>
          toast(
            HYDRATION_COPY.describeRemoved(
              formatVolume(hydrationEntry.amountConsumed, unitSystem),
            ),
            {
              action: {
                label: HYDRATION_COPY.undo,
                onClick: () => undoEntryDeletion({ hydrationEntry }),
              },
            },
          ),
        onError: error => toast.error(error.message),
      },
    )
  }

  const todayEntries = [
    ...(logs.data?.find(log => log.date.slice(0, 10) === today)
      ?.hydrationEntries ?? []),
  ].sort((first, second) => second.consumedAt.localeCompare(first.consumedAt))

  const refresh = () => {
    progress.refetch()
    logs.refetch()
  }

  const closeSettings = () => setIsSettingsVisible(false)

  return {
    isPending: progress.isPending,
    error: progress.error,
    isRefreshing: progress.isRefetching || logs.isRefetching,
    refresh,
    onBack: router.back,
    onOpenSettings: () => setIsSettingsVisible(true),
    status: {
      consumedLabel: formatAmount(consumed),
      targetLabel: HYDRATION_COPY.describeTarget(formatAmount(target)),
      statusLabel: describeStatus(),
      isGoalReached,
    },
    bottle: {
      fillRatio: getBottleFillRatio(consumed, target),
      accessibilityLabel: HYDRATION_COPY.describeBottle(
        formatVolume(consumed, unitSystem),
        formatVolume(target, unitSystem),
      ),
    },
    quickAmounts: DASHBOARD_QUICK_WATER_AMOUNTS[unitSystem].map(amount => {
      const amountLabel = formatVolume(amount, unitSystem)

      return {
        amount,
        label: HYDRATION_COPY.describeAmount(amountLabel),
        accessibilityLabel: HYDRATION_COPY.describeAmountLabel(amountLabel),
        onPress: () => addAmount(amount),
      }
    }),
    onOpenCustomAmount: () => setIsCustomAmountVisible(true),
    timeline: todayEntries.map(hydrationEntry => {
      const time = formatTime(hydrationEntry.consumedAt)

      return {
        id: hydrationEntry.id,
        time,
        amountLabel: formatVolume(hydrationEntry.amountConsumed, unitSystem),
        removeLabel: HYDRATION_COPY.describeRemove(time),
        onRemove: () => removeEntry(hydrationEntry),
      }
    }),
    customAmountSheet: {
      isVisible: isCustomAmountVisible,
      onClose: () => setIsCustomAmountVisible(false),
      onSubmit: (amount: number) => {
        setIsCustomAmountVisible(false)
        addAmount(amount)
      },
    },
    settingsSheet: {
      isVisible: isSettingsVisible,
      targetLabel: formatAmount(target),
      isReminderEnabled: notifications.water,
      onClose: closeSettings,
      onReminderChange: (isEnabled: boolean) =>
        setNotifications({ ...notifications, water: isEnabled }),
      onAdjustGoals: () => {
        closeSettings()
        router.push("/profile/preferences")
      },
    },
  }
}

export type HydrationState = ReturnType<typeof useHydration>

export default useHydration
