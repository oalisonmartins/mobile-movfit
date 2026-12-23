import { useProgress } from "@/presentation/hooks/screens/progress"
import { ProgressScreen } from "@/presentation/screens/progress/progress"

export default function ProgressContainer() {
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
