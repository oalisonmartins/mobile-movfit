import { router } from "expo-router"
import { Flame, Moon, Play, Utensils } from "lucide-react-native"
import { View } from "react-native"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/AppTopbar"
import { Button } from "@/components/Button"
import { AreaChart, RingChart } from "@/components/Charts"
import { DashboardErrorIndicator } from "@/components/dashboard/ErrorIndicator"
import { DashboardHeader } from "@/components/dashboard/Header"
import { DashboardSkeleton } from "@/components/dashboard/Skeleton"
import { EmptyState } from "@/components/Feedback"
import { Screen } from "@/components/Layout"
import { MacroSummary } from "@/components/MacroSummary"
import { Panel } from "@/components/Panel"
import { QuickWaterButton } from "@/components/QuickWaterButton"
import { Text } from "@/components/Text"
import { CHART_DATE_FORMAT } from "@/constants/dates"
import { useTheme } from "@/contexts/theme"
import { useMe } from "@/hooks/queries/user/use-me"
import { useDashboard } from "@/hooks/use-dashboard"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { formatKg } from "@/utils/numbers/format-kg"
import { formatMl } from "@/utils/numbers/format-ml"
import { formatNumber } from "@/utils/numbers/format-number"
import { describeWorkoutDay } from "@/utils/workouts/describe-workout-day"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"

export default function DashboardScreen() {
  const { colors, spacing, sizes } = useTheme()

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

  const history = queries.weight.data?.history ?? []
  const summary = queries.weight.data?.summary

  const workoutDay = findWorkoutDay(queries.plan.data)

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
      <DashboardHeader locale={me.profile.locale} userName={me.name} />

      <Panel.Container>
        <Panel.Header
          title="Macros de hoje"
          action={
            <Button label="Dieta" icon={Utensils} variant="ghost" size="sm" onPress={() => router.navigate("/diet")} />
          }
        />

        <MacroSummary progress={queries.nutrition.data} />
      </Panel.Container>

      {queries.plan.data && (
        <Panel.Container tone="featured">
          <Text variant="eyebrow" color={colors.panel.featured.accent}>
            Treino de hoje
          </Text>

          {workoutDay && !workoutDay.isRest ? (
            <>
              <View style={{ gap: spacing[1] }}>
                <Text variant="sectionTitle" color={colors.panel.featured.title}>
                  {workoutDay.name}
                </Text>
                <Text variant="sm" color={colors.panel.featured.text}>
                  {describeWorkoutDay(workoutDay)}
                </Text>
              </View>
              <Button
                label="Iniciar"
                icon={Play}
                variant="glow"
                onPress={() => router.navigate({ pathname: "/workout/execute", params: { day: workoutDay.id } })}
              />
            </>
          ) : (
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[3] }}>
              <Moon size={sizes.icon.lg} color={colors.panel.featured.accent} />
              <View style={{ flex: 1 }}>
                <Text variant="panelTitle" color={colors.panel.featured.title}>
                  Hoje é dia de descanso
                </Text>
                <Text variant="sm" color={colors.panel.featured.text}>
                  Seu corpo também treina quando recupera.
                </Text>
              </View>
            </View>
          )}
        </Panel.Container>
      )}

      <Panel.Container>
        <Panel.Header
          title="Hidratação"
          description={targetMl ? `Meta calculada: ${formatMl(targetMl)}` : undefined}
          action={<Button label="Ver" variant="ghost" size="sm" onPress={() => router.navigate("/hydration")} />}
        />
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[4] }}>
          <RingChart progress={queries.water.data?.totalConsumed.inPercentage ?? 0} color={colors.progress.ring.water}>
            <Text variant="panelTitle">{Math.round((queries.water.data?.totalConsumed.inPercentage ?? 0) * 100)}%</Text>
          </RingChart>
          <View style={{ flex: 1, gap: spacing[2] }}>
            <Text variant="value">
              {formatNumber(consumedMl)}
              <Text variant="sm" tone="muted">
                {" "}
                / {formatMl(targetMl)}
              </Text>
            </Text>

            <View style={{ flexDirection: "row", gap: spacing[2] }}>
              <QuickWaterButton label="+250 ml" onPress={() => drinkWater(250)} />
              <QuickWaterButton label="+500 ml" onPress={() => drinkWater(500)} />
            </View>
          </View>
        </View>
      </Panel.Container>

      <Panel.Container>
        <Panel.Header
          title="Peso"
          description={summary ? `Atual: ${formatKg(summary.currentWeightInKg)}` : undefined}
          action={<Button label="Ver" variant="ghost" size="sm" onPress={() => router.navigate("/weight")} />}
        />
        {history.length >= 2 ? (
          <AreaChart
            name="Peso"
            height={140}
            data={history.map(h => ({ label: formatApiDate(h.date, CHART_DATE_FORMAT), value: h.weightInKg }))}
            formatValue={v => formatKg(v)}
          />
        ) : (
          <EmptyState variant="inline" icon={Flame} title="Registre seu peso por alguns dias para ver a evolução." />
        )}
      </Panel.Container>
    </Screen>
  )
}
