import { useWorkout } from "@/presentation/hooks/screens/workout"
import { WorkoutScreen } from "@/presentation/screens/workout/workout"

export default function WorkoutPlanContainer() {
  const {
    emptyState,
    error,
    hasPlan,
    header,
    hero,
    isPending,
    isRefreshing,
    menuSheet,
    nextWorkout,
    summary,
    trail,
    refresh,
  } = useWorkout()

  return (
    <WorkoutScreen
      emptyState={emptyState}
      error={error}
      hasPlan={hasPlan}
      header={header}
      hero={hero}
      isPending={isPending}
      isRefreshing={isRefreshing}
      menuSheet={menuSheet}
      nextWorkout={nextWorkout}
      refresh={refresh}
      summary={summary}
      trail={trail}
    />
  )
}
