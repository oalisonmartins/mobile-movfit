import { useToday } from "@/presentation/hooks/screens/dashboard"
import { TodayScreen } from "@/presentation/screens/dashboard/today"

export default function TodayContainer() {
  const {
    agenda,
    error,
    firstDayChecklist,
    goals,
    header,
    isPending,
    isRefreshing,
    nextAction,
    weekSummaryLink,
    onDrinkPress,
    onEatPress,
    onTrainPress,
    refresh,
  } = useToday()

  return (
    <TodayScreen
      agenda={agenda}
      error={error}
      firstDayChecklist={firstDayChecklist}
      goals={goals}
      header={header}
      isPending={isPending}
      isRefreshing={isRefreshing}
      nextAction={nextAction}
      onDrinkPress={onDrinkPress}
      onEatPress={onEatPress}
      onTrainPress={onTrainPress}
      refresh={refresh}
      weekSummaryLink={weekSummaryLink}
    />
  )
}
