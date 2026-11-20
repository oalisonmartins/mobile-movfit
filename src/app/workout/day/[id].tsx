import { router, useLocalSearchParams } from "expo-router"
import { Play, RotateCcw, Trophy } from "lucide-react-native"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { MuscleRadar } from "@/components/common/Charts"
import { ExerciseListItem } from "@/components/common/ExerciseListItem"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import {
  BackHeader,
  PageHeader,
  StickyFooter,
} from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import { GoalNotice } from "@/components/screens/workout/GoalNotice"
import { SetPips } from "@/components/screens/workout/SetPips"
import { WEEK_DAY_LABELS } from "@/constants/labels"
import { useWorkoutPlan } from "@/hooks/queries/workout/use-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutSessionStore } from "@/stores/workout"
import { formatDurationFromSeconds } from "@/utils/dates/format-duration-from-seconds"
import { pluralExercises } from "@/utils/plural-exercises"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { describeGoalsReached } from "@/utils/workouts/describe-goals-reached"
import { findWeekSplitDay } from "@/utils/workouts/find-week-split-day"
import { getDoneSetsByMuscle } from "@/utils/workouts/get-done-sets-by-muscle"
import { getGoalsReachedBySession } from "@/utils/workouts/get-goals-reached-by-session"
import { getWeeklyGoalProgress } from "@/utils/workouts/get-weekly-goal-progress"
import { groupSetsByRadar } from "@/utils/workouts/group-sets-by-radar"
import { filterSessionsInWeek } from "@/utils/workouts/sessions/filter-sessions-in-week"

const RADAR_SIZE = 300

export const WorkoutDayScreen = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { id: workoutDayId, planId } = useLocalSearchParams<{
    id: string
    planId: string
  }>()
  const plan = useWorkoutPlan(planId ?? "")
  const planDays = useWorkoutPlanDays(planId ?? "")
  const history = useWorkoutHistory()
  const setTypeOptions = useSetTypeOptions()
  const activeSession = useWorkoutSessionStore(state => state.session)

  const workoutDays = planDays.data ?? []
  const weekSplit = buildWeekSplit(workoutDays)
  const splitDay = findWeekSplitDay(weekSplit, workoutDayId)
  const workoutDay = splitDay?.workoutDay

  if (
    plan.isLoading ||
    planDays.isLoading ||
    !plan.data ||
    !splitDay ||
    !workoutDay
  ) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title="Treino" onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          {plan.isLoading || planDays.isLoading ? (
            <ScreenSkeleton />
          ) : (
            <ErrorState
              message={
                (plan.error ?? planDays.error)?.message ??
                "Treino não encontrado neste plano"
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

  const isPlanActive = plan.data.isActive
  const exercises = workoutDay.exercises
    .slice()
    .sort((first, second) => first.order - second.order)
  const axes = groupSetsByRadar(
    splitDay.setsByMuscle,
    exercises.map(exercise => ({
      name: exercise.name,
      sets: exercise.targetSets,
      muscle: exercise.primaryMuscle,
    })),
  )
  const trainedAxes = axes
    .filter(axis => axis.value > 0)
    .sort((first, second) => second.value - first.value)

  const isDoneThisWeek = filterSessionsInWeek(history).some(
    session => session.workoutDayId === workoutDay.id,
  )
  const doneBefore = getDoneSetsByMuscle(
    getWeeklyGoalProgress({ sessions: history, workoutDays, setTypeOptions }),
  )
  const goalsNotice =
    isPlanActive && !isDoneThisWeek
      ? describeGoalsReached(
          getGoalsReachedBySession({
            doneBefore,
            added: splitDay.setsByMuscle,
          }),
        )
      : null

  const subtitle = [
    WEEK_DAY_LABELS[workoutDay.weekDay],
    pluralExercises(exercises.length),
    formatDurationFromSeconds(workoutDay.estimatedDurationInSeconds),
    `${splitDay.totalSets} ${splitDay.totalSets === 1 ? "série" : "séries"}`,
  ].join(" · ")

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader
        title={`Treino ${splitDay.letter}`}
        onBack={() => router.back()}
      />
      <ScrollView
        contentContainerStyle={{
          padding: sizes.screen.paddingX,
          gap: sizes.screen.sectionGap,
          paddingBottom:
            (isPlanActive
              ? sizes.screen.contentBottomWithFooter
              : sizes.screen.paddingX) + insets.bottom,
        }}
      >
        <PageHeader title={workoutDay.name} subtitle={subtitle} />

        {trainedAxes.length > 0 ? (
          <Panel.Root>
            <Panel.Header
              title="Músculos trabalhados"
              description="Séries por grupo, pelo músculo principal de cada exercício"
            />
            <View style={{ alignItems: "center" }}>
              <MuscleRadar axes={axes} size={RADAR_SIZE} />
            </View>
            <View
              style={{
                gap: spacing[2.5],
                paddingTop: spacing[3],
                borderTopWidth: 1,
                borderTopColor: colors.surface.divider,
              }}
            >
              {trainedAxes.map(axis => (
                <SetPips.Row
                  key={axis.groupId}
                  label={axis.label}
                  variant="count"
                  done={axis.value}
                />
              ))}
            </View>
          </Panel.Root>
        ) : null}

        {goalsNotice ? (
          <GoalNotice
            icon={Trophy}
            tone="reached"
            title={goalsNotice.title}
            description={goalsNotice.description}
          />
        ) : null}

        <Panel.Root>
          <Panel.Header title="Exercícios" />
          <View>
            {exercises.map((exercise, exerciseIndex) => (
              <ExerciseListItem
                key={exercise.id}
                exercise={exercise}
                index={exerciseIndex}
                first={exerciseIndex === 0}
              />
            ))}
          </View>
        </Panel.Root>
      </ScrollView>

      {isPlanActive ? (
        <StickyFooter>
          {activeSession ? (
            <Button
              label="Continuar treino em andamento"
              icon={RotateCcw}
              style={{ flex: 1 }}
              onPress={() =>
                router.navigate({
                  pathname: "/workout/execute",
                  params: { day: activeSession.workoutDayId },
                })
              }
            />
          ) : (
            <Button
              label="Iniciar este treino"
              icon={Play}
              style={{ flex: 1 }}
              onPress={() =>
                router.navigate({
                  pathname: "/workout/execute",
                  params: { day: workoutDay.id },
                })
              }
            />
          )}
        </StickyFooter>
      ) : null}
    </View>
  )
}

export default WorkoutDayScreen
