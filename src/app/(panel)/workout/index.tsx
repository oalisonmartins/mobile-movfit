import useWorkout from "@/presentation/hooks/screens/use-workout"
import { WorkoutScreen } from "@/presentation/screens/workout"

const WorkoutContainer = () => {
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

export default WorkoutContainer
