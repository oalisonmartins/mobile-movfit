import { router } from "expo-router"
import { Baby, Droplet, Dumbbell, Sun } from "lucide-react-native"
import { useState } from "react"
import type { GoalBreakdownItem } from "@/components/screens/hydration/GoalBreakdownSheet"
import { DASHBOARD_QUICK_WATER_AMOUNTS } from "@/constants/hydration"
import { HYDRATION_COPY } from "@/copies/screens/hydration"
import { useCreateHydrationEntry } from "@/hooks/mutations/hydration/use-create-hydration-entry"
import { useDeleteHydrationEntry } from "@/hooks/mutations/hydration/use-delete-hydration-entry"
import { useUndoHydrationEntryDeletion } from "@/hooks/mutations/hydration/use-undo-hydration-entry-deletion"
import { useHydrationLogs } from "@/hooks/queries/hydration/use-hydration-logs"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { useClimateAdjustment } from "@/hooks/use-climate-adjustment"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { toast } from "@/lib/toast"
import { usePreferences } from "@/stores/preferences"
import type { HydrationEntry } from "@/types/hydration-entry"
import type { HydrationGoalBreakdown } from "@/types/hydration-goal-breakdown"
import { formatTime } from "@/utils/dates/format-time"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { describeGoalReasons } from "@/utils/hydration/describe-goal-reasons"
import { formatWaterAmount } from "@/utils/hydration/format-water-amount"
import { getBottleFillRatio } from "@/utils/hydration/get-bottle-fill-ratio"
import { getGoalExtra } from "@/utils/hydration/get-goal-extra"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatVolume } from "@/utils/units/format-volume"

const pickGoalCause = (breakdown: HydrationGoalBreakdown) => {
  if ((breakdown.climate ?? 0) > 0) return "heat" as const
  if (breakdown.training > 0) return "training" as const

  return "other" as const
}

const useHydration = () => {
  const today = toApiDate(nowInTimezone())
  const progress = useHydrationProgress(today)
  const logs = useHydrationLogs(today, today)
  const { unitSystem: profileUnitSystem } = useUnitSystem()
  const notifications = usePreferences(({ state }) => state.notifications)
  const setNotifications = usePreferences(
    ({ actions }) => actions.setNotifications,
  )

  const { mutate: createEntry } = useCreateHydrationEntry()
  const { mutate: deleteEntry } = useDeleteHydrationEntry()
  const { mutate: undoEntryDeletion } = useUndoHydrationEntryDeletion()

  const [isCustomAmountVisible, setIsCustomAmountVisible] = useState(false)
  const [isSettingsVisible, setIsSettingsVisible] = useState(false)
  const [isBreakdownVisible, setIsBreakdownVisible] = useState(false)
  const climate = useClimateAdjustment()

  const unitSystem = progress.data?.unitSystem ?? profileUnitSystem
  const target = progress.data?.targetConsumption ?? 0
  const consumed = progress.data?.totalConsumed.amount ?? 0
  const remaining = Math.max(0, target - consumed)
  const isGoalReached = target > 0 && consumed >= target
  const breakdown = progress.data?.goalBreakdown ?? null
  const goalExtra = breakdown ? getGoalExtra(breakdown) : 0
  const goalReasons = breakdown ? describeGoalReasons(breakdown) : []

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
          toast.removed(
            HYDRATION_COPY.describeRemoved(
              formatVolume(hydrationEntry.amountConsumed, unitSystem),
            ),
            {
              label: HYDRATION_COPY.undo,
              onClick: () => undoEntryDeletion({ hydrationEntry }),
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

  const describeExtra = (amount: number) =>
    HYDRATION_COPY.breakdown.describeExtra(formatVolume(amount, unitSystem))

  const describeHeat = () => {
    const temperature = breakdown?.maxApparentTemperatureInCelsius

    return temperature === null || temperature === undefined
      ? HYDRATION_COPY.breakdown.heatWithoutTemperature
      : HYDRATION_COPY.breakdown.describeHeat(formatNumber(temperature))
  }

  const breakdownItems: GoalBreakdownItem[] = breakdown
    ? [
        {
          key: "base",
          icon: Droplet,
          tone: "info" as const,
          label: HYDRATION_COPY.breakdown.base,
          description: HYDRATION_COPY.breakdown.baseDescription,
          value: formatAmount(breakdown.base),
        },
        ...(breakdown.training > 0
          ? [
              {
                key: "training",
                icon: Dumbbell,
                tone: "brand" as const,
                label: HYDRATION_COPY.breakdown.training,
                description: HYDRATION_COPY.breakdown.trainingDescription,
                value: describeExtra(breakdown.training),
              },
            ]
          : []),
        ...(breakdown.pregnancyOrLactation > 0
          ? [
              {
                key: "pregnancy",
                icon: Baby,
                tone: "pink" as const,
                label: HYDRATION_COPY.breakdown.pregnancy,
                description: HYDRATION_COPY.breakdown.pregnancyDescription,
                value: describeExtra(breakdown.pregnancyOrLactation),
              },
            ]
          : []),
        ...((breakdown.climate ?? 0) > 0
          ? [
              {
                key: "heat",
                icon: Sun,
                tone: "warning" as const,
                label: HYDRATION_COPY.breakdown.heat,
                description: describeHeat(),
                value: describeExtra(breakdown.climate ?? 0),
              },
            ]
          : []),
      ]
    : []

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
      reason: breakdown
        ? {
            label:
              goalExtra > 0 && goalReasons.length > 0
                ? HYDRATION_COPY.describeReasons(
                    describeExtra(goalExtra),
                    goalReasons,
                  )
                : HYDRATION_COPY.howItWorks,
            isHighlighted: goalExtra > 0,
            cause: pickGoalCause(breakdown),
            onPress: () => setIsBreakdownVisible(true),
          }
        : undefined,
    },
    breakdownSheet: {
      isVisible: isBreakdownVisible,
      items: breakdownItems,
      hasClimate: (breakdown?.climate ?? 0) > 0,
      climate,
      onClose: () => setIsBreakdownVisible(false),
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
