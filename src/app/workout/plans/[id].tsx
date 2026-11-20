import { router, useLocalSearchParams } from "expo-router"
import { Moon, PencilLine, RotateCcw } from "lucide-react-native"
import { useState } from "react"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { ExerciseListItem } from "@/components/common/ExerciseListItem"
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
import { WEEK_DAY_LABELS } from "@/constants/labels"
import { WEEK_DAYS } from "@/enums/workout"
import { useActivateWorkoutPlan } from "@/hooks/mutations/workout/use-activate-workout-plan"
import { useWorkoutPlan } from "@/hooks/queries/workout/use-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { describeWorkoutDay } from "@/utils/workouts/describe-workout-day"

export const WorkoutPlanDetailScreen = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { id } = useLocalSearchParams<{ id: string }>()
  const plan = useWorkoutPlan(id ?? "")
  const planDays = useWorkoutPlanDays(id ?? "")
  const activatePlan = useActivateWorkoutPlan()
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
  const trainingDays = (planDays.data ?? [])
    .filter(day => !day.isRest)
    .sort(
      (first, second) =>
        WEEK_DAYS.indexOf(first.weekDay) - WEEK_DAYS.indexOf(second.weekDay),
    )
  const createdAtLabel = formatInTimezone(
    workoutPlan.createdAt,
    "d 'de' MMMM 'de' yyyy",
  )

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
          subtitle={`${workoutPlan.isActive ? "Em uso" : "Não está em uso"} · ${trainingDays.length} ${
            trainingDays.length === 1 ? "treino" : "treinos"
          } por semana · criado em ${createdAtLabel}`}
        />

        {trainingDays.length === 0 ? (
          <EmptyState
            variant="inline"
            icon={Moon}
            title="Este plano não tem dias de treino"
          />
        ) : (
          trainingDays.map(workoutDay => (
            <Panel.Root key={workoutDay.id}>
              <Panel.Header
                title={workoutDay.name}
                description={`${WEEK_DAY_LABELS[workoutDay.weekDay]} · ${describeWorkoutDay(workoutDay)}`}
              />
              <View>
                {workoutDay.exercises
                  .slice()
                  .sort((first, second) => first.order - second.order)
                  .map((exercise, exerciseIndex) => (
                    <ExerciseListItem
                      key={exercise.id}
                      exercise={exercise}
                      index={exerciseIndex}
                      first={exerciseIndex === 0}
                    />
                  ))}
              </View>
            </Panel.Root>
          ))
        )}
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
