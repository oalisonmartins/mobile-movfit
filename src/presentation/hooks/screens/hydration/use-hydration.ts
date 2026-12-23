import { router } from "expo-router"
import { Baby, Droplet, Dumbbell, Sun } from "lucide-react-native"
import { useState } from "react"
import { getGoalExtra } from "@/application/adapters/hydration"
import { formatTime } from "@/application/helpers/dates/format-time"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatVolume } from "@/application/helpers/units/format-volume"
import { useCreateHydrationEntry } from "@/application/hooks/data/hydration/use-create-hydration-entry"
import { useDeleteHydrationEntry } from "@/application/hooks/data/hydration/use-delete-hydration-entry"
import { useGetHydrationLogs } from "@/application/hooks/data/hydration/use-get-hydration-logs"
import { useGetHydrationProgress } from "@/application/hooks/data/hydration/use-get-hydration-progress"
import { useUpdateHydrationEntry } from "@/application/hooks/data/hydration/use-update-hydration-entry"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { DASHBOARD_QUICK_HYDRATION_AMOUNTS } from "@/presentation/constants/hydration"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"
import { describeGoalReasons } from "@/presentation/helpers/hydration/describe-goal-reasons"
import { formatHydrationAmount } from "@/presentation/helpers/hydration/format-hydration-amount"
import { getBottleFillRatio } from "@/presentation/helpers/hydration/get-bottle-fill-ratio"
import { useReminderToggle } from "@/presentation/hooks/notifications/use-reminder-toggle"
import { useClimateAdjustment } from "@/presentation/hooks/use-climate-adjustment"
import { GoalBreakdownItem } from "@/presentation/types/goal-breakdown-item"
import type {
  HydrationEntry,
  HydrationGoalBreakdown,
} from "@/shared/contracts/hydration"
import { toast } from "@/shared/lib/toast"

function pickGoalCause(breakdown: HydrationGoalBreakdown) {
  if ((breakdown.climate ?? 0) > 0) {
    return "heat" as const
  }
  if (breakdown.training > 0) {
    return "workout" as const
  }

  return "other" as const
}

interface EditSession {
  key: string
  hydrationEntry: HydrationEntry
}

export function useHydration() {
  const today = toApiDate(nowInTimezone())
  const progress = useGetHydrationProgress(today)
  const logs = useGetHydrationLogs(today, today)
  const { unitSystem: profileUnitSystem } = useUnitSystem()
  const { notifications, toggleReminder } = useReminderToggle()

  const { mutate: createEntry } = useCreateHydrationEntry()
  const { mutate: deleteEntry } = useDeleteHydrationEntry()
  const { mutate: updateEntry } = useUpdateHydrationEntry()

  const [isCustomAmountVisible, setIsCustomAmountVisible] = useState(false)
  const [isSettingsVisible, setIsSettingsVisible] = useState(false)
  const [isBreakdownVisible, setIsBreakdownVisible] = useState(false)
  const [editSession, setEditSession] = useState<EditSession | null>(null)
  const [isEditVisible, setIsEditVisible] = useState(false)
  const climate = useClimateAdjustment()

  const unitSystem = progress.data?.unitSystem ?? profileUnitSystem
  const target = progress.data?.targetConsumption ?? 0
  const consumed = progress.data?.totalConsumed.amount ?? 0
  const remaining = Math.max(0, target - consumed)
  const isGoalReached = target > 0 && consumed >= target
  const breakdown = progress.data?.goalBreakdown ?? null
  const goalExtra = breakdown ? getGoalExtra(breakdown) : 0
  const goalReasons = breakdown ? describeGoalReasons(breakdown) : []

  function formatAmount(amount: number) {
    return formatHydrationAmount({
      amount,
      unitSystem,
      litersUnit: HYDRATION_COPY.litersUnit,
    })
  }

  function describeStatus() {
    if (target <= 0) {
      return HYDRATION_COPY.noGoal
    }
    if (isGoalReached) {
      return HYDRATION_COPY.goalReached
    }

    return HYDRATION_COPY.describeRemaining(formatVolume(remaining, unitSystem))
  }

  function addAmount(amount: number) {
    createEntry(
      { amount },
      {
        onError: error => {
          return toast.error(error.message)
        },
      },
    )
  }

  function removeEntry(hydrationEntry: HydrationEntry) {
    // Not saved yet: the server has no id to delete.
    if (hydrationEntry.id.startsWith("optimistic-")) {
      return
    }

    deleteEntry(
      { hydrationEntry },
      {
        onSuccess: () => {
          return toast.removed(
            HYDRATION_COPY.describeRemoved(
              formatVolume(hydrationEntry.amountConsumed, unitSystem),
            ),
            {
              label: HYDRATION_COPY.undo,
              onClick: () => {
                createEntry({
                  amount: hydrationEntry.amountConsumed,
                  consumedAt: hydrationEntry.consumedAt,
                })
              },
            },
          )
        },
        onError: error => {
          return toast.error(error.message)
        },
      },
    )
  }

  function startEditing(hydrationEntry: HydrationEntry) {
    if (hydrationEntry.id.startsWith("optimistic-")) {
      return
    }

    setEditSession({
      key: `${hydrationEntry.id}-${Date.now()}`,
      hydrationEntry,
    })
    setIsEditVisible(true)
  }

  function saveEditedAmount(amount: number) {
    setIsEditVisible(false)

    const hydrationEntry = editSession?.hydrationEntry

    if (!hydrationEntry || amount === hydrationEntry.amountConsumed) {
      return
    }

    updateEntry(
      { hydrationEntry, amount },
      {
        onError: error => {
          return toast.error(error.message)
        },
      },
    )
  }

  const todayEntries = [
    ...(logs.data?.find(log => {
      return log.date.slice(0, 10) === today
    })?.hydrationEntries ?? []),
  ].sort((first, second) => {
    return second.consumedAt.localeCompare(first.consumedAt)
  })

  function refresh() {
    progress.refetch()
    logs.refetch()
  }

  function closeSettings() {
    setIsSettingsVisible(false)
  }

  function describeExtra(amount: number) {
    return HYDRATION_COPY.breakdown.describeExtra(
      formatVolume(amount, unitSystem),
    )
  }

  function describeHeat() {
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
                key: "workout",
                icon: Dumbbell,
                tone: "brand" as const,
                label: HYDRATION_COPY.breakdown.workout,
                description: HYDRATION_COPY.breakdown.workoutDescription,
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
    onOpenSettings: () => {
      setIsSettingsVisible(true)
    },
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
            onPress: () => {
              setIsBreakdownVisible(true)
            },
          }
        : undefined,
    },
    breakdownSheet: {
      isVisible: isBreakdownVisible,
      items: breakdownItems,
      hasClimate: (breakdown?.climate ?? 0) > 0,
      climate,
      onClose: () => {
        setIsBreakdownVisible(false)
      },
    },
    bottle: {
      fillRatio: getBottleFillRatio(consumed, target),
      accessibilityLabel: HYDRATION_COPY.describeBottle(
        formatVolume(consumed, unitSystem),
        formatVolume(target, unitSystem),
      ),
    },
    quickAmounts: DASHBOARD_QUICK_HYDRATION_AMOUNTS[unitSystem].map(amount => {
      const amountLabel = formatVolume(amount, unitSystem)

      return {
        amount,
        label: HYDRATION_COPY.describeAmount(amountLabel),
        accessibilityLabel: HYDRATION_COPY.describeAmountLabel(amountLabel),
        onPress: () => {
          addAmount(amount)
        },
      }
    }),
    onOpenCustomAmount: () => {
      setIsCustomAmountVisible(true)
    },
    timeline: todayEntries.map(hydrationEntry => {
      const time = formatTime(hydrationEntry.consumedAt)

      return {
        id: hydrationEntry.id,
        time,
        amountLabel: formatVolume(hydrationEntry.amountConsumed, unitSystem),
        removeLabel: HYDRATION_COPY.describeRemove(time),
        editLabel: HYDRATION_COPY.describeEdit(time),
        onRemove: () => {
          removeEntry(hydrationEntry)
        },
        onEdit: () => {
          startEditing(hydrationEntry)
        },
      }
    }),
    customAmountSheet: {
      isVisible: isCustomAmountVisible,
      onClose: () => {
        setIsCustomAmountVisible(false)
      },
      onSubmit: (amount: number) => {
        setIsCustomAmountVisible(false)
        addAmount(amount)
      },
    },
    editAmountSheet: {
      sessionKey: editSession?.key ?? "",
      isVisible: isEditVisible,
      title: HYDRATION_COPY.editSheet.title,
      description: HYDRATION_COPY.editSheet.describeDescription(
        editSession ? formatTime(editSession.hydrationEntry.consumedAt) : "",
      ),
      submitLabel: HYDRATION_COPY.editSheet.submit,
      initialValue: editSession
        ? String(editSession.hydrationEntry.amountConsumed)
        : "",
      onClose: () => {
        setIsEditVisible(false)
      },
      onSubmit: saveEditedAmount,
    },
    settingsSheet: {
      isVisible: isSettingsVisible,
      targetLabel: formatAmount(target),
      isReminderEnabled: notifications.hydration,
      onClose: closeSettings,
      onReminderChange: (isEnabled: boolean) => {
        return toggleReminder("hydration", isEnabled)
      },
      onAdjustGoals: () => {
        closeSettings()
        router.push("/profile/preferences")
      },
    },
  }
}

export type UseHydrationReturn = ReturnType<typeof useHydration>
