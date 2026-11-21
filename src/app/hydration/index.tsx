import { format, subDays } from "date-fns"
import { router } from "expo-router"
import { useState } from "react"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { Chart, RingChart } from "@/components/common/Charts"
import { DrinkWater } from "@/components/common/DrinkWater"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader, PageHeader, Screen } from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import { CustomAmountSheet } from "@/components/screens/hydration/CustomAmountSheet"
import { EntriesHistoryList } from "@/components/screens/hydration/EntriesHistory/EntriesHistoryList"
import { CHART_DATE_FORMAT } from "@/constants/dates"
import { useCreateHydrationEntry } from "@/hooks/mutations/hydration/use-create-hydration-entry"
import { useHydrationLogs } from "@/hooks/queries/hydration/use-hydration-logs"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { getLast7DaysRange } from "@/utils/dates/get-last-7-days-range"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatPercent } from "@/utils/numbers/format-percent"
import { formatVolume } from "@/utils/units/format-volume"

const CHART_VALUE_HEADROOM = 1.15

const HydrationScreen = () => {
  const {
    theme: { colors },
  } = useUnistyles()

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
      <Screen header={<BackHeader title="Hidratação" onBack={router.back} />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (hydrationProgress.isError) {
    return (
      <Screen
        header={<BackHeader title="Hidratação" onBack={router.back} />}
        onRefresh={refetch}
        refreshing={hydrationProgress.isRefetching}
      >
        <ErrorState
          message={hydrationProgress.error.message}
          onRetry={refetch}
        />
      </Screen>
    )
  }

  const { unitSystem } = hydrationProgress.data
  const target = hydrationProgress.data.targetConsumption
  const consumed = hydrationProgress.data.totalConsumed.amount
  const percent = hydrationProgress.data.totalConsumed.inPercentage
  const isGoalReached = target > 0 && consumed >= target

  const add = (amount: number) => {
    createHydrationEntry(
      { amount },
      {
        onSuccess: () =>
          toast.success(`${formatVolume(amount, unitSystem)} registrados`),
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
        hydrationLog?.hydrationEntries.reduce(
          (totalConsumed, hydrationEntry) => {
            return totalConsumed + hydrationEntry.amountConsumed
          },
          0,
        ) ?? 0,
    }
  })

  const chartLabels = chart.map(day => day.label)
  const chartValues = chart.map(day => day.value)
  const chartMaximum = Math.max(...chartValues, target) * CHART_VALUE_HEADROOM

  const toggleSheetVisibility = () => {
    setCustomOpen(visibility => !visibility)
  }

  return (
    <Screen
      header={<BackHeader title="Hidratação" onBack={router.back} />}
      onRefresh={refetch}
      refreshing={hydrationProgress.isRefetching || hydrationLogs.isRefetching}
    >
      <PageHeader title="Hidratação" />

      <Panel.Root style={{ alignItems: "center" }}>
        <RingChart
          size="large"
          progress={percent}
          color={isGoalReached ? colors.palette.success : colors.water.ring}
        >
          <Text variant="display" color={colors.progress.ring.text}>
            {formatNumber(consumed, 1)}
          </Text>

          <Text variant="sm" color={colors.progress.ring.sub}>
            de {formatVolume(target, unitSystem)} · {formatPercent(percent)}
          </Text>
        </RingChart>

        <DrinkWater.Root>
          <DrinkWater.QuickButtons />
          <DrinkWater.CustomButton onPress={toggleSheetVisibility} />
        </DrinkWater.Root>
      </Panel.Root>

      <Panel.Root>
        <Panel.Header title="Últimos 7 dias" />
        <Chart.Root
          labels={chartLabels}
          values={chartValues}
          scale="zero"
          maximum={chartMaximum}
          hasBoundaryGap
          accessibilityLabel={`Gráfico de consumo com ${chart.length} dias`}
        >
          <Chart.Plot>
            <Chart.Grid />
            <Chart.XAxis showAllLabels />
            <Chart.Cursor />
            <Chart.Bars
              values={chartValues}
              goal={target}
              color={colors.water.ring}
            />
            {target > 0 ? <Chart.GoalLine value={target} /> : null}
          </Chart.Plot>
          <Chart.Tooltip
            series={[
              {
                label: "Consumo",
                color: colors.water.ring,
                values: chartValues,
              },
            ]}
            formatValue={value => formatVolume(value, unitSystem)}
          />
        </Chart.Root>
      </Panel.Root>

      <Panel.Root>
        <Panel.Header title="Histórico do dia" />
        <EntriesHistoryList hydrationLogs={hydrationLogs.data} range={week} />
      </Panel.Root>

      <CustomAmountSheet
        isVisible={customOpen}
        onClose={toggleSheetVisibility}
        onSubmit={amount => {
          toggleSheetVisibility()
          add(amount)
        }}
      />
    </Screen>
  )
}

export default HydrationScreen
