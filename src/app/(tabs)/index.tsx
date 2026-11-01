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
import { DASHBOARD_QUICK_WATER_AMOUNTS_IN_ML } from "@/constants/hydration"
import { useTheme } from "@/contexts/theme"
import { useMe } from "@/hooks/queries/user/use-me"
import { useDashboard } from "@/hooks/use-dashboard"
import { useWorkoutStreak } from "@/hooks/use-workout-streak"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { formatMl } from "@/utils/numbers/format-ml"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatPercent } from "@/utils/numbers/format-percent"
import { formatSigned } from "@/utils/numbers/format-signed"

export default function DashboardScreen() {
  const { colors, spacing } = useTheme()

  const { data: me } = useMe()
  const streak = useWorkoutStreak()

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

  const completedWorkoutsThisWeek = streak.week.filter(Boolean).length
  const plannedWorkoutsPerWeek = queries.plan.data?.workoutDays.filter(workoutDay => !workoutDay.isRest).length ?? 0

  const drinkWater = async (amountInMl: number) => {
    try {
      await addWater({ amountInMl })
      toast.success(`${formatMl(amountInMl)} registrados`)
    } catch (error) {
      toast.error((error as Error).message)
    }
  }

  return (
    <Screen header={<AppTopbar showGreeting />} onRefresh={refetchAll} refreshing={isRefetching}>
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
          <RingChart
            progress={waterProgress}
            color={targetMl > 0 && remainingMl === 0 ? colors.palette.success : colors.progress.ring.water}
          >
            <Text variant="value">{formatPercent(waterProgress)}</Text>
          </RingChart>

          <View style={{ flex: 1, gap: spacing[1] }}>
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
          {DASHBOARD_QUICK_WATER_AMOUNTS_IN_ML.map(amountInMl => (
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
          label="Treinos"
          value={formatNumber(completedWorkoutsThisWeek)}
          unit={plannedWorkoutsPerWeek ? `/ ${plannedWorkoutsPerWeek}` : undefined}
          sub="Nesta semana"
          onPress={() => router.navigate("/workout")}
        />
      </View>
    </Screen>
  )
}
