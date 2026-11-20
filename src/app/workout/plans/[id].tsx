import { router, useLocalSearchParams } from "expo-router"
import { Moon, PencilLine, Plus, RotateCcw } from "lucide-react-native"
import { useState } from "react"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { RingChart } from "@/components/common/Charts"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import {
  BackHeader,
  PageHeader,
  StickyFooter,
} from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import { GoalNotice } from "@/components/screens/workout/GoalNotice"
import { SetPips } from "@/components/screens/workout/SetPips"
import { TrainingDayRow } from "@/components/screens/workout/TrainingDayRow"
import { MUSCLE_LABELS } from "@/constants/labels"
import { useActivateWorkoutPlan } from "@/hooks/mutations/workout/use-activate-workout-plan"
import { useWorkoutPlan } from "@/hooks/queries/workout/use-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { describeTrainingDay } from "@/utils/workouts/describe-training-day"
import { describeWeeklyGoalGaps } from "@/utils/workouts/describe-weekly-goal-gaps"
import { describeWeeklyGoalOutlook } from "@/utils/workouts/describe-weekly-goal-outlook"
import { getWeeklyGoalProgress } from "@/utils/workouts/get-weekly-goal-progress"

export const WorkoutPlanDetailScreen = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { id } = useLocalSearchParams<{ id: string }>()
  const plan = useWorkoutPlan(id ?? "")
  const planDays = useWorkoutPlanDays(id ?? "")
  const activatePlan = useActivateWorkoutPlan()
  const history = useWorkoutHistory()
  const setTypeOptions = useSetTypeOptions()
  const [isActivateOpen, setIsActivateOpen] = useState(false)

  const activate = (workoutPlanId: string) => {
    activatePlan.mutate(workoutPlanId, {
      onSuccess: () => {
        setIsActivateOpen(false)
        toast.success("Plano em uso")
        router.dismissTo("/workout")
      },
      onError: error => toast.error(error.message),
    })
  }

  if (
    plan.isLoading ||
    planDays.isLoading ||
    plan.isError ||
    planDays.isError ||
    !plan.data
  ) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title="Plano de treino" onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          {plan.isLoading || planDays.isLoading ? (
            <ScreenSkeleton />
          ) : (
            <ErrorState
              message={
                (plan.error ?? planDays.error)?.message ??
                "Plano de treino não encontrado"
              }
              onRetry={() => {
                plan.refetch()
                planDays.refetch()
              }}
            />
          )}
        </View>
      </View>
    )
  }

  const workoutPlan = plan.data
  const workoutDays = planDays.data ?? []
  const weekSplit = buildWeekSplit(workoutDays)
  const trainingDays = weekSplit.days.filter(day => day.workoutDay !== null)
  const createdAtLabel = formatInTimezone(
    workoutPlan.createdAt,
    "d 'de' MMMM 'de' yyyy",
  )
  const isActive = workoutPlan.isActive
  const goalProgress = getWeeklyGoalProgress({
    sessions: isActive ? history : [],
    workoutDays,
    setTypeOptions,
  })
  const goalGaps = describeWeeklyGoalGaps(goalProgress.muscles)

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader title="Plano de treino" onBack={() => router.back()} />
      <ScrollView
        contentContainerStyle={{
          padding: sizes.screen.paddingX,
          gap: sizes.screen.sectionGap,
          paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
        }}
      >
        <PageHeader
          title={workoutPlan.name}
          subtitle={`${isActive ? "Em uso" : "Não está em uso"} · criado em ${createdAtLabel}`}
        />

        {trainingDays.length === 0 ? (
          <EmptyState
            variant="inline"
            icon={Moon}
            title="Este plano não tem dias de treino"
          />
        ) : (
          <Panel.Root>
            <Panel.Header
              title={`${trainingDays.length} ${trainingDays.length === 1 ? "treino" : "treinos"} por semana`}
            />
            <View>
              {trainingDays.map((day, dayIndex) =>
                day.workoutDay && day.letter ? (
                  <TrainingDayRow
                    key={day.weekDay}
                    isFirst={dayIndex === 0}
                    letter={day.letter}
                    name={day.workoutDay.name}
                    description={describeTrainingDay(day)}
                    onPress={() =>
                      router.navigate({
                        pathname: "/workout/day/[id]",
                        params: {
                          id: day.workoutDay?.id ?? "",
                          planId: workoutPlan.id,
                        },
                      })
                    }
                  />
                ) : null,
              )}
            </View>
          </Panel.Root>
        )}

        {goalProgress.muscles.length > 0 ? (
          <Panel.Root>
            {isActive ? (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: spacing[4],
                }}
              >
                <RingChart
                  size="medium"
                  progress={
                    goalProgress.plannedSets === 0
                      ? 0
                      : goalProgress.doneSets / goalProgress.plannedSets
                  }
                >
                  <Text
                    variant="value"
                    style={{ fontVariant: ["tabular-nums"] }}
                  >
                    {goalProgress.doneSets}
                  </Text>
                  <Text variant="caption" tone="muted">
                    de {goalProgress.plannedSets}
                  </Text>
                </RingChart>
                <View style={{ flex: 1, gap: spacing[1] }}>
                  <Text variant="panelTitle" accessibilityRole="header">
                    Metas da semana
                  </Text>
                  <Text variant="sm" tone="secondary">
                    {describeWeeklyGoalOutlook(goalProgress)}
                  </Text>
                </View>
              </View>
            ) : (
              <Panel.Header
                title="Séries por semana"
                description="Séries planejadas por músculo, com a meta de 10"
              />
            )}
            <SetPips.Legend isPlannedOnly={!isActive} />
            <View
              style={{
                gap: spacing[2],
                paddingTop: spacing[3],
                borderTopWidth: 1,
                borderTopColor: colors.surface.divider,
              }}
            >
              {goalProgress.muscles.map(row => (
                <SetPips.Row
                  key={row.muscle}
                  label={MUSCLE_LABELS[row.muscle]}
                  variant="goal"
                  done={row.doneSets}
                  planned={row.plannedSets}
                  isPlannedOnly={!isActive}
                />
              ))}
            </View>
          </Panel.Root>
        ) : null}

        {goalGaps ? (
          <GoalNotice
            icon={Plus}
            tone="pending"
            title={goalGaps.title}
            description={goalGaps.description}
          />
        ) : null}
      </ScrollView>

      <StickyFooter>
        {workoutPlan.isActive ? (
          <Button
            label="Editar plano"
            icon={PencilLine}
            onPress={() => router.navigate("/workout/edit")}
            style={{ flex: 1 }}
          />
        ) : (
          <Button
            label="Usar este plano"
            icon={RotateCcw}
            onPress={() => setIsActivateOpen(true)}
            style={{ flex: 1 }}
          />
        )}
      </StickyFooter>

      <ConfirmSheet
        visible={isActivateOpen}
        onClose={() => setIsActivateOpen(false)}
        title="Voltar a usar este plano?"
        description="Ele passa a ser o seu plano da semana. O plano atual fica guardado em Meus planos de treino."
        confirmLabel="Usar este plano"
        loading={activatePlan.isPending}
        onConfirm={() => activate(workoutPlan.id)}
      />
    </View>
  )
}

export default WorkoutPlanDetailScreen
