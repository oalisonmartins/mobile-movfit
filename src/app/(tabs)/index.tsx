import { router } from "expo-router"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { AppTopbar } from "@/components/common/AppTopbar"
import { RingChart } from "@/components/common/Charts"
import { DrinkWater } from "@/components/common/DrinkWater"
import { Screen } from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import { StatCard } from "@/components/common/StatCard"
import { Text } from "@/components/common/Text"
import { DashboardErrorIndicator } from "@/components/screens/dashboard/ErrorIndicator"
import { DashboardSkeleton } from "@/components/screens/dashboard/Skeleton"
import { TodayWorkout } from "@/components/screens/dashboard/TodayWorkout"
import { MacroSummary } from "@/components/screens/MacroSummary"
import { useMe } from "@/hooks/queries/user/use-me"
import { useDashboard } from "@/hooks/use-dashboard"
import { useWorkoutStreak } from "@/hooks/use-workout-streak"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { formatMl } from "@/utils/numbers/format-ml"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatPercent } from "@/utils/numbers/format-percent"
import { formatSigned } from "@/utils/numbers/format-signed"

export const DashboardScreen = () => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()

  const { data: me } = useMe()
  const streak = useWorkoutStreak()

  const { queries, refetchAll, isError, isPending, isRefetching } = useDashboard()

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
  const plannedWorkoutsPerWeek = queries.planDays.data?.filter(workoutDay => !workoutDay.isRest).length ?? 0

  return (
    <Screen header={<AppTopbar showGreeting />} onRefresh={refetchAll} refreshing={isRefetching}>
      {queries.plan.data && (
        <TodayWorkout.Root plan={queries.plan.data} workoutDays={queries.planDays.data ?? []}>
          <TodayWorkout.Header />
          <TodayWorkout.Summary />
          <TodayWorkout.StartButton />
        </TodayWorkout.Root>
      )}

      <Panel.Root>
        <Panel.Header
          title="Macros de hoje"
          action={<Panel.Link accessibilityLabel="Ver dieta" onPress={() => router.navigate("/diet")} />}
        />
        <MacroSummary progress={queries.nutrition.data} />
      </Panel.Root>

      <Panel.Root>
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

        <DrinkWater.Root>
          <DrinkWater.QuickButtons />
        </DrinkWater.Root>
      </Panel.Root>

      <View style={{ flexDirection: "row", gap: spacing[2.5] }}>
        <StatCard.Root onPress={() => router.navigate("/weight")}>
          <StatCard.Header label="Peso · 30 dias" />
          <StatCard.Value
            value={summary ? formatDecimal(summary.currentWeightInKg, 1) : "—"}
            unit={summary ? "kg" : undefined}
          />
          <StatCard.Footer>
            <StatCard.Description>
              {summary ? `Variação ${formatSigned(summary.differenceInKg, "kg")}` : "Registre seu peso"}
            </StatCard.Description>
            <StatCard.Trend data={history.map(entry => entry.weightInKg)} color={colors.statCard.spark.weight} />
          </StatCard.Footer>
        </StatCard.Root>

        <StatCard.Root onPress={() => router.navigate("/workout")}>
          <StatCard.Header label="Treinos" />
          <StatCard.Value
            value={formatNumber(completedWorkoutsThisWeek)}
            unit={plannedWorkoutsPerWeek ? `/ ${plannedWorkoutsPerWeek}` : undefined}
          />
          <StatCard.Footer>
            <StatCard.Description>Nesta semana</StatCard.Description>
          </StatCard.Footer>
        </StatCard.Root>
      </View>
    </Screen>
  )
}

export default DashboardScreen
