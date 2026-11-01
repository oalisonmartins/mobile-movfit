import { router } from "expo-router"
import { View } from "react-native"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/AppTopbar"
import { RingChart } from "@/components/Charts"
import { DashboardErrorIndicator } from "@/components/dashboard/ErrorIndicator"
import { DashboardSkeleton } from "@/components/dashboard/Skeleton"
import { TodayWorkout } from "@/components/dashboard/TodayWorkout"
import { Screen } from "@/components/Layout"
import { MacroSummary } from "@/components/MacroSummary"
import { Panel } from "@/components/Panel"
import { QuickWaterButton } from "@/components/QuickWaterButton"
import { StatCard } from "@/components/StatCard"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { useMe } from "@/hooks/queries/user/use-me"
import { useDashboard } from "@/hooks/use-dashboard"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { formatMl } from "@/utils/numbers/format-ml"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatPercent } from "@/utils/numbers/format-percent"
import { formatSigned } from "@/utils/numbers/format-signed"

const WEEK_LENGTH_IN_DAYS = 7
const QUICK_WATER_AMOUNTS_IN_ML = [250, 500] as const

export default function DashboardScreen() {
  const { colors, spacing } = useTheme()

  const { data: me } = useMe()

  const {
    queries,
    addWater: { mutateAsync: addWater },
    refetchAll,
    isError,
    isPending,
    isRefetching,
  } = useDashboard()

  if (isPending) {
    return <DashboardSkeleton />
  }

  if (isError) {
    return (
      <DashboardErrorIndicator
        refetchFn={refetchAll}
        errorMessage={isError.error.message}
        isRefetching={isRefetching}
        userLocale={me.profile.locale}
        userName={me.name}
      />
    )
  }

  const consumedMl = queries.water.data?.totalConsumed.inMl ?? 0
  const targetMl = queries.water.data?.targetConsumptionInMl ?? 0
  const remainingMl = Math.max(targetMl - consumedMl, 0)
  const waterProgress = queries.water.data?.totalConsumed.inPercentage ?? 0

  const history = queries.weight.data?.history ?? []
  const summary = queries.weight.data?.summary

  const waterLogs = queries.waterLogs.data ?? []
  const daysOnWaterGoal = waterLogs.filter(
    log => log.targetConsumptionInMl > 0 && log.totalConsumedInMl >= log.targetConsumptionInMl,
  ).length
  const waterTrend = [...waterLogs]
    .sort((first, second) => first.date.localeCompare(second.date))
    .map(log => log.totalConsumedInMl)

  const drinkWater = async (amountInMl: number) => {
    try {
      await addWater({ amountInMl })
      toast.success(`${formatMl(amountInMl)} registrados`)
    } catch (error) {
      toast.error((error as Error).message)
    }
  }

  return (
    <Screen header={<AppTopbar />} onRefresh={refetchAll} refreshing={isRefetching}>
      {queries.plan.data && (
        <TodayWorkout.Root plan={queries.plan.data}>
          <TodayWorkout.Header />
          <TodayWorkout.Summary />
          <TodayWorkout.StartButton />
        </TodayWorkout.Root>
      )}

      <Panel.Container>
        <Panel.Header
          title="Macros de hoje"
          action={<Panel.Link accessibilityLabel="Ver dieta" onPress={() => router.navigate("/diet")} />}
        />

        <MacroSummary progress={queries.nutrition.data} />
      </Panel.Container>

      <Panel.Container>
        <Panel.Header
          title="Hidratação"
          action={<Panel.Link accessibilityLabel="Ver hidratação" onPress={() => router.navigate("/hydration")} />}
        />

        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[4] }}>
          <RingChart progress={waterProgress} color={colors.progress.ring.water}>
            <Text variant="value">{formatPercent(waterProgress)}</Text>
            <Text variant="caption" tone="muted">
              da meta
            </Text>
          </RingChart>

          <View style={{ flex: 1, gap: spacing[1] }}>
            <Text variant="caption" tone="muted">
              Consumido hoje
            </Text>
            <Text variant="value" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85}>
              {formatNumber(consumedMl)}
              <Text variant="sm" tone="muted">
                {" "}
                / {formatMl(targetMl)}
              </Text>
            </Text>
            <Text variant="sm" tone={remainingMl > 0 ? "secondary" : "success"}>
              {remainingMl > 0 ? `Faltam ${formatMl(remainingMl)}` : "Meta do dia batida"}
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: spacing[2] }}>
          {QUICK_WATER_AMOUNTS_IN_ML.map(amountInMl => (
            <QuickWaterButton key={amountInMl} label={`+${amountInMl} ml`} onPress={() => drinkWater(amountInMl)} />
          ))}
        </View>
      </Panel.Container>

      <View style={{ flexDirection: "row", gap: spacing[2.5] }}>
        <StatCard
          label="Peso · 30 dias"
          value={summary ? formatDecimal(summary.currentWeightInKg, 1) : "—"}
          unit={summary ? "kg" : undefined}
          sub={summary ? `Variação ${formatSigned(summary.differenceInKg, "kg")}` : "Registre seu peso"}
          spark={history.map(entry => entry.weightInKg)}
          sparkColor={colors.statCard.spark.weight}
          onPress={() => router.navigate("/weight")}
        />

        <StatCard
          label="Água · 7 dias"
          value={formatNumber(daysOnWaterGoal)}
          unit={`/ ${WEEK_LENGTH_IN_DAYS} dias`}
          sub="Na meta diária"
          spark={waterTrend}
          sparkColor={colors.statCard.spark.water}
          onPress={() => router.navigate("/hydration")}
        />
      </View>
    </Screen>
  )
}
