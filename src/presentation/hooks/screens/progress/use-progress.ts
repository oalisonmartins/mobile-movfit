import { subDays } from "date-fns"
import { router } from "expo-router"
import { useState } from "react"
import { UNIT_LABELS } from "@/application/adapters/units"
import { formatApiDate } from "@/application/helpers/dates/format-api-date"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { getWeightChange } from "@/application/helpers/progress/get-weight-change"
import { formatWeight } from "@/application/helpers/units/format-weight"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { useGetWeightEvolution } from "@/application/hooks/data/weight/use-get-weight-evolution"
import { useRegisterWeight } from "@/application/hooks/data/weight/use-register-weight"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { useDailyProgress } from "@/presentation/hooks/use-daily-progress"
import { weightTextSchema } from "@/presentation/schemas"
import { CHART_DATE_FORMAT } from "@/shared/constants/date-formats"
import { parseDecimal } from "@/shared/helpers/parse-decimal"
import { getInitials } from "@/shared/helpers/user/get-initials"
import { toast } from "@/shared/lib/toast"

const { weight: COPY } = PROGRESS_COPY

type ProgressView = (typeof PROGRESS_COPY.views)[number]["value"]
type Period = (typeof COPY.periods)[number]["value"]

export function useProgress() {
  const today = nowInTimezone()
  const [view, setView] = useState<ProgressView>("weight")
  const [period, setPeriod] = useState<Period>("90")
  const [weightInput, setWeightInput] = useState("")
  const [weightError, setWeightError] = useState<string>()
  const [isReminderOpen, setIsReminderOpen] = useState(false)
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)
  const dailyProgress = useDailyProgress()
  const evolution = useGetWeightEvolution(
    toApiDate(subDays(today, Number(period))),
    toApiDate(today),
  )
  const register = useRegisterWeight()
  const data = evolution.data
  const unitSystem = data?.unitSystem ?? "METRIC"
  const unit = UNIT_LABELS[unitSystem].weight
  const history = data?.history ?? []
  const current = data?.summary?.currentWeight ?? null
  const change = getWeightChange({ history, today })
  const targetWeight = profile.data?.targetWeight ?? null

  function describeGoal() {
    if (targetWeight === null || current === null) {
      return null
    }

    const remaining = Math.abs(targetWeight - current)

    if (remaining < 0.05) {
      return COPY.describeGoalReached(formatWeight(targetWeight, unitSystem))
    }

    return COPY.describeGoal(
      formatWeight(targetWeight, unitSystem),
      formatDecimal(remaining),
    )
  }

  function describeChange() {
    if (change === null || change === 0) {
      return COPY.noRecentChange
    }

    return COPY.lastSevenDays
  }

  function describeChartHint() {
    if (history.length === 1) {
      return COPY.oneRecordHint
    }
    if (history.length === 0 && current !== null) {
      return COPY.noRecordsInPeriod
    }

    return COPY.emptyChart
  }

  function submit() {
    if (register.isPending) {
      return
    }

    const parsed = weightTextSchema(unitSystem).safeParse(weightInput)

    if (!parsed.success) {
      setWeightError(parsed.error.issues[0]?.message)
      return
    }

    setWeightError(undefined)
    register.mutate(
      { weight: parseDecimal(weightInput), date: toApiDate(nowInTimezone()) },
      {
        onSuccess: () => {
          toast.success(COPY.registered)
          setWeightInput("")
        },
        onError: error => {
          return toast.error(error.message)
        },
      },
    )
  }

  return {
    view: {
      options: PROGRESS_COPY.views,
      value: view,
      onChange: setView,
    },
    header: {
      initials: getInitials(me.name ?? "") || "·",
      progress: dailyProgress.progress,
      onAvatarPress: () => {
        router.push("/profile")
      },
      onReminder: () => {
        setIsReminderOpen(true)
      },
      onNewMeasurement:
        view === "measurements"
          ? () => {
              router.push("/progress/new-measurement")
            }
          : undefined,
    },
    isPending: evolution.isPending,
    errorMessage: evolution.isError ? evolution.error.message : null,
    onRetry: () => {
      return evolution.refetch()
    },
    isRefreshing: evolution.isRefetching,
    summary: {
      value: current === null ? null : formatDecimal(current),
      unit,
      change,
      changeLabel: change ? formatWeight(Math.abs(change), unitSystem) : null,
      description: [
        current === null ? COPY.noRecords : describeChange(),
        describeGoal(),
      ]
        .filter(Boolean)
        .join(" · "),
    },
    chart: {
      period: {
        options: COPY.periods,
        value: period,
        onChange: setPeriod,
      },
      labels: history.map(record => {
        return formatApiDate(record.date, CHART_DATE_FORMAT)
      }),
      values: history.map(record => {
        return record.weight
      }),
      accessibilityLabel: COPY.describeChartLabel(
        period,
        current === null ? "" : formatWeight(current, unitSystem),
      ),
      formatValue: (value: number) => {
        return formatWeight(value, unitSystem)
      },
      hint: history.length >= 2 ? null : describeChartHint(),
    },
    register: {
      value: weightInput,
      unit,
      error: weightError,
      isPending: register.isPending,
      onChangeText: (value: string) => {
        setWeightInput(value)
        setWeightError(undefined)
      },
      onSubmit: submit,
    },
    reminderSheet: {
      isVisible: isReminderOpen,
      closeSheet: () => {
        setIsReminderOpen(false)
      },
    },
  }
}

export type UseProgressReturn = ReturnType<typeof useProgress>
