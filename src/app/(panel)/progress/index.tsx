import useProgress from "@/presentation/hooks/screens/use-progress"
import { ProgressScreen } from "@/presentation/screens/progress"

const ProgressContainer = () => {
  const {
    chart,
    errorMessage,
    header,
    isPending,
    isRefreshing,
    register,
    reminderSheet,
    summary,
    view,
    onRetry,
  } = useProgress()

  return (
    <ProgressScreen
      chart={chart}
      errorMessage={errorMessage}
      header={header}
      isPending={isPending}
      isRefreshing={isRefreshing}
      onRetry={onRetry}
      register={register}
      reminderSheet={reminderSheet}
      summary={summary}
      view={view}
    />
  )
}

export default ProgressContainer
