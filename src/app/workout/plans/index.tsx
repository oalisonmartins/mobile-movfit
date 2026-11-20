import { router } from "expo-router"
import { ClipboardList, Dumbbell } from "lucide-react-native"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { BackHeader } from "@/components/common/Layout"
import { Settings } from "@/components/common/Settings"
import { useWorkoutPlans } from "@/hooks/queries/workout/use-workout-plans"
import type { WorkoutPlan } from "@/types/workout"
import { describePlanSummary } from "@/utils/workouts/describe-plan-summary"

const openPlan = (workoutPlanId: string) =>
  router.navigate({
    pathname: "/workout/plans/[id]",
    params: { id: workoutPlanId },
  })

const sortByNewest = (plans: WorkoutPlan[]) =>
  plans
    .slice()
    .sort(
      (first, second) => second.createdAt.getTime() - first.createdAt.getTime(),
    )

export const WorkoutPlansScreen = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const plans = useWorkoutPlans()

  const activePlan = plans.data?.find(plan => plan.isActive)
  const previousPlans = sortByNewest(
    plans.data?.filter(plan => !plan.isActive) ?? [],
  )

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader title="Meus planos de treino" onBack={() => router.back()} />
      <ScrollView
        contentContainerStyle={{
          padding: sizes.screen.paddingX,
          gap: sizes.screen.sectionGap,
          paddingBottom: sizes.screen.paddingX + insets.bottom,
        }}
      >
        {plans.isPending ? (
          <ScreenSkeleton cards={2} />
        ) : plans.isError ? (
          <ErrorState
            message={plans.error.message}
            onRetry={() => plans.refetch()}
          />
        ) : plans.data.length === 0 ? (
          <EmptyState
            icon={Dumbbell}
            title="Nenhum plano de treino ainda"
            description="Os planos que você criar ficam guardados aqui para consultar ou voltar a usar."
            actionLabel="Criar plano de treino"
            onAction={() => router.navigate("/workout/new")}
          />
        ) : (
          <>
            {activePlan ? (
              <Settings.Section title="Em uso">
                <Settings.Row
                  isFirst
                  icon={ClipboardList}
                  tone="brand"
                  label={activePlan.name}
                  description={describePlanSummary(activePlan)}
                  onPress={() => openPlan(activePlan.id)}
                />
              </Settings.Section>
            ) : null}

            {previousPlans.length > 0 ? (
              <Settings.Section
                title="Anteriores"
                footer="Abra um plano para ver a semana completa ou voltar a usá-lo."
              >
                {previousPlans.map((plan, planIndex) => (
                  <Settings.Row
                    key={plan.id}
                    isFirst={planIndex === 0}
                    icon={ClipboardList}
                    label={plan.name}
                    description={describePlanSummary(plan)}
                    onPress={() => openPlan(plan.id)}
                  />
                ))}
              </Settings.Section>
            ) : null}
          </>
        )}
      </ScrollView>
    </View>
  )
}

export default WorkoutPlansScreen
