import { router } from "expo-router"
import { Dumbbell, Flame, Moon, Play, Plus, Salad, Scale, Utensils } from "lucide-react-native"
import { View } from "react-native"
import { toast } from "sonner-native"

import { useActiveDiet } from "@/api/diet"
import { pickProgress, useNutritionProgress } from "@/api/goals"
import { useMe } from "@/api/profile"
import { lastSevenDays, useAddWater, useHydrationLogs, useHydrationProgress } from "@/api/water"
import { useWeightEvolution } from "@/api/weight"
import { useActiveWorkoutPlan } from "@/api/workout"
import { AppTopbar } from "@/components/AppTopbar"
import { Button } from "@/components/Button"
import { AreaChart } from "@/components/Charts"
import { EmptyState, ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { PageHeader, Panel, PanelTitle, Screen } from "@/components/Layout"
import { MacroBar, RingProgress } from "@/components/Progress"
import { QuickWaterButton } from "@/components/QuickWaterButton"
import { StatCard } from "@/components/StatCard"
import { Text } from "@/components/Text"
import {
  addDays,
  firstName,
  formatDay,
  formatKg,
  formatLongToday,
  formatMl,
  formatNumber,
  formatSigned,
  greetingByHour,
  todayApiDay,
} from "@/lib/format"
import { describeWaterRemaining } from "@/lib/water"
import { describeWorkoutDay, findWorkoutDay } from "@/lib/workout"
import { useTheme } from "@/theme/ThemeProvider"

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export default function DashboardScreen() {
  const { colors, spacing, sizes } = useTheme()
  const today = todayApiDay()
  const week = lastSevenDays()

  const me = useMe()
  const nutrition = useNutritionProgress(today)
  const water = useHydrationProgress(today)
  const waterLogs = useHydrationLogs(week.from, week.to)
  const weight = useWeightEvolution(addDays(today, -30), today)
  const plan = useActiveWorkoutPlan()
  const diet = useActiveDiet()
  const addWater = useAddWater()

  const queries = [me, nutrition, water, weight, plan, diet]
  const loading = queries.some(q => q.isPending)
  const failed = queries.find(q => q.isError)
  const refreshing = queries.some(q => q.isRefetching)
  const refetchAll = () => {
    for (const q of [...queries, waterLogs]) q.refetch()
  }

  const header = (
    <PageHeader
      eyebrow={capitalize(formatLongToday())}
      title={`${greetingByHour()}, ${firstName(me.data?.name ?? "")} 👋`}
      subtitle="Aqui está o seu dia — treino, dieta, água e peso, tudo num lugar."
      actions={
        <>
          <Button
            label="Registrar peso"
            icon={Scale}
            variant="outline"
            size="sm"
            onPress={() => router.navigate("/peso")}
          />
          <Button label="Registrar refeição" icon={Plus} size="sm" onPress={() => router.navigate("/dieta")} />
        </>
      }
    />
  )

  if (loading) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={4} />
      </Screen>
    )
  }

  if (failed) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetchAll} refreshing={refreshing}>
        {header}
        <ErrorState message={failed.error?.message} onRetry={refetchAll} />
      </Screen>
    )
  }

  const kcal = pickProgress(nutrition.data, "calories")
  const protein = pickProgress(nutrition.data, "proteins")
  const consumedMl = water.data?.totalConsumed.inMl ?? 0
  const targetMl = water.data?.targetConsumptionInMl ?? 0
  const history = weight.data?.history ?? []
  const summary = weight.data?.summary
  const workoutDay = findWorkoutDay(plan.data)
  const isEmpty = !plan.data && !diet.data && history.length <= 1 && consumedMl === 0

  const add = (ml: number) =>
    addWater.mutate(ml, {
      onSuccess: () => toast.success(`${formatMl(ml)} registrados`),
      onError: e => toast.error(e.message),
    })

  return (
    <Screen header={<AppTopbar />} onRefresh={refetchAll} refreshing={refreshing}>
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
          spark={(waterLogs.data ?? []).map(l => l.totalConsumedInMl)}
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
            onAction={() => router.navigate("/treino/novo")}
          />
          <EmptyState
            icon={Salad}
            tone="success"
            title="Monte sua dieta"
            description="Suas metas de calorias e macros já estão calculadas — falta organizar as refeições."
            actionLabel="Configurar minha dieta"
            onAction={() => router.navigate("/dieta/nova")}
          />
          <EmptyState
            icon={Scale}
            tone="pink"
            title="Registre seu peso para começar a ver sua evolução"
            actionLabel="Registrar peso"
            onAction={() => router.navigate("/peso")}
          />
        </>
      ) : (
        <>
          {/* Treino de hoje */}
          {plan.data ? (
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
                    onPress={() => router.navigate({ pathname: "/treino/executar", params: { day: workoutDay.id } })}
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
              <Button label="Criar plano de treino" variant="outline" onPress={() => router.navigate("/treino/novo")} />
            </Panel>
          )}

          {/* Hidratação */}
          <Panel>
            <PanelTitle
              title="Hidratação"
              description={targetMl ? `Meta calculada: ${formatMl(targetMl)}` : undefined}
              action={<Button label="Ver" variant="ghost" size="sm" onPress={() => router.navigate("/hidratacao")} />}
            />
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[4] }}>
              <RingProgress progress={water.data?.totalConsumed.inPercentage ?? 0} color={colors.progress.ring.water}>
                <Text variant="panelTitle">{Math.round((water.data?.totalConsumed.inPercentage ?? 0) * 100)}%</Text>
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
              {describeWaterRemaining(consumedMl, targetMl)}
            </Text>
          </Panel>

          {/* Macros */}
          <Panel>
            <PanelTitle
              title="Macros de hoje"
              action={
                <Button
                  label="Dieta"
                  icon={Utensils}
                  variant="ghost"
                  size="sm"
                  onPress={() => router.navigate("/dieta")}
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
              value={pickProgress(nutrition.data, "carbohydrates")?.consumed ?? 0}
              goal={pickProgress(nutrition.data, "carbohydrates")?.target ?? 0}
              unit="g"
              color={colors.progress.macros.carbs}
            />
            <MacroBar
              label="Gorduras"
              value={pickProgress(nutrition.data, "fats")?.consumed ?? 0}
              goal={pickProgress(nutrition.data, "fats")?.target ?? 0}
              unit="g"
              color={colors.progress.macros.fat}
            />
          </Panel>

          {/* Peso */}
          <Panel>
            <PanelTitle
              title="Peso"
              description={summary ? `Atual: ${formatKg(summary.currentWeightInKg)}` : undefined}
              action={<Button label="Ver" variant="ghost" size="sm" onPress={() => router.navigate("/peso")} />}
            />
            {history.length >= 2 ? (
              <AreaChart
                height={140}
                data={history.map(h => ({ label: formatDay(h.date), value: h.weightInKg }))}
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
