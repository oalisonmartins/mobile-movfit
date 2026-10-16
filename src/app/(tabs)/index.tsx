import { router } from "expo-router"
import { Dumbbell, Flame, Moon, Play, Plus, Salad, Scale, Utensils } from "lucide-react-native"
import { View } from "react-native"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/AppTopbar"
import { Button } from "@/components/Button"
import { AreaChart } from "@/components/Charts"
import { EmptyState, ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { PageHeader, Panel, PanelTitle, Screen } from "@/components/Layout"
import { MacroBar, RingProgress } from "@/components/Progress"
import { QuickWaterButton } from "@/components/QuickWaterButton"
import { StatCard } from "@/components/StatCard"
import { Text } from "@/components/Text"
import { CHART_DATE_FORMAT } from "@/constants/dates"
import { useTheme } from "@/contexts/theme"
import { pickProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { useMe } from "@/hooks/queries/user/use-me"
import { useDashboard } from "@/hooks/use-dashboard"
import { capitalize } from "@/utils/capitalize"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { formatAsFullDate } from "@/utils/dates/format-as-full-date"
import { getGreetingByHour } from "@/utils/dates/get-greeting-by-hour"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { getFirstName } from "@/utils/get-first-name"
import { describeHydrationRemaining } from "@/utils/hydration/describe-hydration-remaining"
import { formatKg } from "@/utils/numbers/format-kg"
import { formatMl } from "@/utils/numbers/format-ml"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatSigned } from "@/utils/numbers/format-signed"
import { describeWorkoutDay } from "@/utils/workouts/describe-workout-day"
import { findWorkoutDay } from "@/utils/workouts/find-workout-day"

export default function DashboardScreen() {
  const { colors, spacing, sizes } = useTheme()

  const { data: me } = useMe()

  const {
    queries,
    addWater: { mutate: addWater },
    refetchAll,
    isError,
    isPending,
    isRefetching,
  } = useDashboard()

  const header = (
    <PageHeader
      eyebrow={capitalize(formatAsFullDate(nowInTimezone(), me.profile.locale))}
      title={`${getGreetingByHour()}, ${getFirstName(me.name ?? "")} 👋`}
      subtitle="Aqui está o seu dia — treino, dieta, água e peso, tudo num lugar."
      actions={
        <>
          <Button
            label="Registrar peso"
            icon={Scale}
            variant="outline"
            size="sm"
            onPress={() => router.navigate("/weight")}
          />
          <Button label="Registrar refeição" icon={Plus} size="sm" onPress={() => router.navigate("/diet")} />
        </>
      }
    />
  )

  if (isPending) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={4} />
      </Screen>
    )
  }

  if (isError) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetchAll} refreshing={isRefetching}>
        {header}
        <ErrorState message={isError.error?.message} onRetry={refetchAll} />
      </Screen>
    )
  }

  const kcal = pickProgress(queries.nutrition.data, "calories")
  const protein = pickProgress(queries.nutrition.data, "proteins")

  const consumedMl = queries.water.data?.totalConsumed.inMl ?? 0
  const targetMl = queries.water.data?.targetConsumptionInMl ?? 0

  const history = queries.weight.data?.history ?? []
  const summary = queries.weight.data?.summary

  const workoutDay = findWorkoutDay(queries.plan.data)
  const isEmpty = !queries.plan.data && !queries.diet.data && history.length <= 1 && consumedMl === 0

  const add = (ml: number) => {
    return addWater(
      { amountInMl: ml },
      {
        onSuccess: () => toast.success(`${formatMl(ml)} registrados`),
        onError: error => toast.error(error.message),
      },
    )
  }

  return (
    <Screen header={<AppTopbar />} onRefresh={refetchAll} refreshing={isRefetching}>
      {header}

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[3] }}>
        <StatCard
          label="Calorias"
          value={formatNumber(kcal?.consumed ?? 0)}
          unit="kcal"
          sub={kcal ? `de ${formatNumber(kcal.target)} kcal` : undefined}
        />
        <StatCard
          label="Proteínas"
          value={formatNumber(protein?.consumed ?? 0)}
          unit="g"
          sub={protein ? `de ${formatNumber(protein.target)} g` : undefined}
        />
        <StatCard
          label="Água"
          value={formatNumber(consumedMl)}
          unit="ml"
          sub={`de ${formatMl(targetMl)}`}
          spark={(queries.waterLogs.data ?? []).map(l => l.totalConsumedInMl)}
          sparkColor={colors.statCard.spark.water}
        />
        <StatCard
          label="Peso"
          value={summary ? formatNumber(summary.currentWeightInKg, 1) : "—"}
          unit="kg"
          sub={summary ? "últimos 30 dias" : "Registre seu peso"}
          delta={summary && summary.differenceInKg !== 0 ? formatSigned(summary.differenceInKg, "kg") : undefined}
          deltaDirection={summary && summary.differenceInKg > 0 ? "up" : "down"}
          spark={history.map(h => h.weightInKg)}
          sparkColor={colors.statCard.spark.weight}
        />
      </View>

      {isEmpty ? (
        <>
          <EmptyState
            icon={Dumbbell}
            title="Você ainda não tem um plano de treino ativo"
            description="Geramos seu cronograma da semana a partir dos dias e do tempo que você tem."
            actionLabel="Criar plano de treino"
            onAction={() => router.navigate("/workout/new")}
          />
          <EmptyState
            icon={Salad}
            tone="success"
            title="Monte sua dieta"
            description="Suas metas de calorias e macros já estão calculadas — falta organizar as refeições."
            actionLabel="Configurar minha dieta"
            onAction={() => router.navigate("/diet/new")}
          />
          <EmptyState
            icon={Scale}
            tone="pink"
            title="Registre seu peso para começar a ver sua evolução"
            actionLabel="Registrar peso"
            onAction={() => router.navigate("/weight")}
          />
        </>
      ) : (
        <>
          {queries.plan.data ? (
            <Panel tone="night">
              <Text variant="eyebrow" color={colors.panel.night.accent}>
                Treino de hoje
              </Text>
              {workoutDay && !workoutDay.isRest ? (
                <>
                  <View style={{ gap: spacing[1] }}>
                    <Text variant="sectionTitle" color={colors.panel.night.title}>
                      {workoutDay.name}
                    </Text>
                    <Text variant="sm" color={colors.panel.night.text}>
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
                  <Moon size={sizes.icon.lg} color={colors.panel.night.accent} />
                  <View style={{ flex: 1 }}>
                    <Text variant="panelTitle" color={colors.panel.night.title}>
                      Hoje é dia de descanso
                    </Text>
                    <Text variant="sm" color={colors.panel.night.text}>
                      Seu corpo também treina quando recupera.
                    </Text>
                  </View>
                </View>
              )}
            </Panel>
          ) : (
            <Panel>
              <PanelTitle title="Treino de hoje" />
              <EmptyState variant="inline" icon={Dumbbell} title="Você ainda não tem um plano de treino ativo" />
              <Button label="Criar plano de treino" variant="outline" onPress={() => router.navigate("/workout/new")} />
            </Panel>
          )}

          <Panel>
            <PanelTitle
              title="Hidratação"
              description={targetMl ? `Meta calculada: ${formatMl(targetMl)}` : undefined}
              action={<Button label="Ver" variant="ghost" size="sm" onPress={() => router.navigate("/hydration")} />}
            />
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[4] }}>
              <RingProgress
                progress={queries.water.data?.totalConsumed.inPercentage ?? 0}
                color={colors.progress.ring.water}
              >
                <Text variant="panelTitle">
                  {Math.round((queries.water.data?.totalConsumed.inPercentage ?? 0) * 100)}%
                </Text>
              </RingProgress>
              <View style={{ flex: 1, gap: spacing[2] }}>
                <Text variant="value">
                  {formatNumber(consumedMl)}
                  <Text variant="sm" tone="muted">
                    {" "}
                    / {formatMl(targetMl)}
                  </Text>
                </Text>
                <View style={{ flexDirection: "row", gap: spacing[2] }}>
                  <QuickWaterButton label="+250 ml" onPress={() => add(250)} />
                  <QuickWaterButton label="+500 ml" onPress={() => add(500)} />
                </View>
              </View>
            </View>
            <Text variant="caption" tone="muted">
              {describeHydrationRemaining(consumedMl, targetMl)}
            </Text>
          </Panel>

          <Panel>
            <PanelTitle
              title="Macros de hoje"
              action={
                <Button
                  label="Dieta"
                  icon={Utensils}
                  variant="ghost"
                  size="sm"
                  onPress={() => router.navigate("/diet")}
                />
              }
            />
            <MacroBar
              label="Calorias"
              value={kcal?.consumed ?? 0}
              goal={kcal?.target ?? 0}
              unit="kcal"
              color={colors.progress.macros.calories}
            />
            <MacroBar
              label="Proteínas"
              value={protein?.consumed ?? 0}
              goal={protein?.target ?? 0}
              unit="g"
              color={colors.progress.macros.protein}
            />
            <MacroBar
              label="Carboidratos"
              value={pickProgress(queries.nutrition.data, "carbohydrates")?.consumed ?? 0}
              goal={pickProgress(queries.nutrition.data, "carbohydrates")?.target ?? 0}
              unit="g"
              color={colors.progress.macros.carbs}
            />
            <MacroBar
              label="Gorduras"
              value={pickProgress(queries.nutrition.data, "fats")?.consumed ?? 0}
              goal={pickProgress(queries.nutrition.data, "fats")?.target ?? 0}
              unit="g"
              color={colors.progress.macros.fat}
            />
          </Panel>

          <Panel>
            <PanelTitle
              title="Peso"
              description={summary ? `Atual: ${formatKg(summary.currentWeightInKg)}` : undefined}
              action={<Button label="Ver" variant="ghost" size="sm" onPress={() => router.navigate("/weight")} />}
            />
            {history.length >= 2 ? (
              <AreaChart
                height={140}
                data={history.map(h => ({ label: formatApiDate(h.date, CHART_DATE_FORMAT), value: h.weightInKg }))}
                formatValue={v => formatKg(v)}
              />
            ) : (
              <EmptyState
                variant="inline"
                icon={Flame}
                title="Registre seu peso por alguns dias para ver a evolução."
              />
            )}
          </Panel>
        </>
      )}
    </Screen>
  )
}
