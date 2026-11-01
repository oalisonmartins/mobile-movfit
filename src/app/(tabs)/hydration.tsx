import { format, subDays } from "date-fns"
import { useState } from "react"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/AppTopbar"
import { BarChart, RingChart } from "@/components/Charts"
import { DrinkWater } from "@/components/DrinkWater"
import { ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { CustomAmountSheet } from "@/components/hydration/CustomAmountSheet"
import { EntriesHistoryList } from "@/components/hydration/EntriesHistory/EntriesHistoryList"
import { PageHeader, Screen } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { Text } from "@/components/Text"
import { CHART_DATE_FORMAT } from "@/constants/dates"
import { useTheme } from "@/contexts/theme"
import { useCreateHydrationEntry } from "@/hooks/mutations/hydration/use-create-hydration-entry"
import { useHydrationLogs } from "@/hooks/queries/hydration/use-hydration-logs"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { getLast7DaysRange } from "@/utils/dates/get-last-7-days-range"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatMl } from "@/utils/numbers/format-ml"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatPercent } from "@/utils/numbers/format-percent"

const HydrationScreen = () => {
  const { colors } = useTheme()

  const [customOpen, setCustomOpen] = useState(false)

  const today = nowInTimezone()
  const week = getLast7DaysRange(today)
  const hydrationProgress = useHydrationProgress(week.end)
  const hydrationLogs = useHydrationLogs(week.start, week.end)

  const { mutate: createHydrationEntry } = useCreateHydrationEntry()

  const refetch = () => {
    hydrationProgress.refetch()
    hydrationLogs.refetch()
  }

  if (hydrationProgress.isPending) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (hydrationProgress.isError) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={hydrationProgress.isRefetching}>
        <ErrorState message={hydrationProgress.error.message} onRetry={refetch} />
      </Screen>
    )
  }

  const target = hydrationProgress.data.targetConsumptionInMl
  const consumed = hydrationProgress.data.totalConsumed.inMl
  const percent = hydrationProgress.data.totalConsumed.inPercentage
  const isGoalReached = target > 0 && consumed >= target

  const add = (amountInMl: number) => {
    createHydrationEntry(
      { amountInMl },
      {
        onSuccess: () => toast.success(`${formatMl(amountInMl)} registrados`),
        onError: error => toast.error(error.message),
      },
    )
  }

  const chart = Array.from({ length: 7 }, (_, i) => {
    const day = subDays(today, 6 - i)

    const hydrationLog = hydrationLogs.data?.find(hydrationLog => {
      return hydrationLog.date.slice(0, 10) === toApiDate(day)
    })

    return {
      label: format(day, CHART_DATE_FORMAT),
      value:
        hydrationLog?.hydrationEntries.reduce((totalConsumed, hydrationEntry) => {
          return totalConsumed + hydrationEntry.amountConsumedInMl
        }, 0) ?? 0,
    }
  })

  const toggleSheetVisibility = () => {
    setCustomOpen(visibility => !visibility)
  }

  return (
    <Screen
      header={<AppTopbar />}
      onRefresh={refetch}
      refreshing={hydrationProgress.isRefetching || hydrationLogs.isRefetching}
    >
      <PageHeader title="Hidratação" />

      <Panel.Root style={{ alignItems: "center" }}>
        <RingChart size="large" progress={percent} color={isGoalReached ? colors.palette.success : colors.water.ring}>
          <Text variant="display" color={colors.progress.ring.text}>
            {formatNumber(consumed)}
          </Text>

          <Text variant="sm" color={colors.progress.ring.sub}>
            de {formatMl(target)} · {formatPercent(percent)}
          </Text>
        </RingChart>

        <DrinkWater.Root>
          <DrinkWater.QuickButtons />
          <DrinkWater.CustomButton onPress={toggleSheetVisibility} />
        </DrinkWater.Root>
      </Panel.Root>

      <Panel.Root>
        <Panel.Header title="Últimos 7 dias" />
        <BarChart name="Consumo" data={chart} goal={target} color={colors.water.ring} formatValue={formatMl} />
      </Panel.Root>

      <Panel.Root>
        <Panel.Header title="Histórico do dia" />
        <EntriesHistoryList hydrationLogs={hydrationLogs.data} range={week} />
      </Panel.Root>

      <CustomAmountSheet
        isVisible={customOpen}
        onClose={toggleSheetVisibility}
        onSubmit={amountInMl => {
          toggleSheetVisibility()
          add(amountInMl)
        }}
      />
    </Screen>
  )
}

export default HydrationScreen
