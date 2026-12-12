import { subDays } from "date-fns"
import { router } from "expo-router"
import { useState } from "react"
import { CHART_DATE_FORMAT } from "@/constants/dates/formats"
import { UNIT_LABELS } from "@/constants/units"
import { toast } from "@/infrastructure/lib/toast"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { useProfile } from "@/presentation/hooks/data/profile/use-profile"
import { useMe } from "@/presentation/hooks/data/user/use-me"
import { useRegisterWeight } from "@/presentation/hooks/data/weight/use-register-weight"
import { useWeightEvolution } from "@/presentation/hooks/data/weight/use-weight-evolution"
import { useDailyProgress } from "@/presentation/hooks/use-daily-progress"
import { weightText } from "@/presentation/schemas/profile"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { getWeightChange } from "@/utils/progress/get-weight-change"
import { formatWeight } from "@/utils/units/format-weight"
import { getInitials } from "@/utils/user/get-initials"

const { weight: COPY } = PROGRESS_COPY

type ProgressView = (typeof PROGRESS_COPY.views)[number]["value"]
type Period = (typeof COPY.periods)[number]["value"]

const useProgress = () => {
  const today = nowInTimezone()
  const [view, setView] = useState<ProgressView>("weight")
  const [period, setPeriod] = useState<Period>("90")
  const [weightInput, setWeightInput] = useState("")
  const [weightError, setWeightError] = useState<string>()
  const [isReminderOpen, setIsReminderOpen] = useState(false)
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const dailyProgress = useDailyProgress()
  const evolution = useWeightEvolution(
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

  const describeGoal = () => {
    if (targetWeight === null || current === null) return null

    const remaining = Math.abs(targetWeight - current)

    if (remaining < 0.05)
      return COPY.describeGoalReached(formatWeight(targetWeight, unitSystem))

    return COPY.describeGoal(
      formatWeight(targetWeight, unitSystem),
      formatDecimal(remaining),
    )
  }

  const describeChange = () => {
    if (change === null || change === 0) return COPY.noRecentChange

    return COPY.lastSevenDays
  }

  const describeChartHint = () => {
    if (history.length === 1) return COPY.oneRecordHint
    if (history.length === 0 && current !== null) return COPY.noRecordsInPeriod

    return COPY.emptyChart
  }

  const submit = () => {
    if (register.isPending) return

    const parsed = weightText(unitSystem).safeParse(weightInput)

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
        onError: error => toast.error(error.message),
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
      onAvatarPress: () => router.push("/profile"),
      onReminder: () => setIsReminderOpen(true),
      onNewMeasurement:
        view === "measurements"
          ? () => router.push("/progress/new-measurement")
          : undefined,
    },
    isPending: evolution.isPending,
    errorMessage: evolution.isError ? evolution.error.message : null,
    onRetry: () => evolution.refetch(),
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
      labels: history.map(record =>
        formatApiDate(record.date, CHART_DATE_FORMAT),
      ),
      values: history.map(record => record.weight),
      accessibilityLabel: COPY.describeChartLabel(
        period,
        current === null ? "" : formatWeight(current, unitSystem),
      ),
      formatValue: (value: number) => formatWeight(value, unitSystem),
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
      closeSheet: () => setIsReminderOpen(false),
    },
  }
}

export type ProgressState = ReturnType<typeof useProgress>

export default useProgress
