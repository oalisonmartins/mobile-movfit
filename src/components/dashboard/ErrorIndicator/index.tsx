import { AppTopbar } from "@/components/AppTopbar"
import { ErrorState } from "@/components/Feedback"
import { Screen } from "@/components/Layout"

type Props = {
  refetchFn: () => void
  isRefetching: boolean
  errorMessage: string
  userLocale: string
  userName: string
}

export const DashboardErrorIndicator = ({ refetchFn, errorMessage, isRefetching }: Props) => {
  return (
    <Screen header={<AppTopbar showGreeting />} onRefresh={refetchFn} refreshing={isRefetching}>
      <ErrorState message={errorMessage} onRetry={refetchFn} />
    </Screen>
  )
}
