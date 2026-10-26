import { AppTopbar } from "@/components/AppTopbar"
import { ErrorState } from "@/components/Feedback"
import { Screen } from "@/components/Layout"
import { DashboardHeader } from "../Header"

type Props = {
  refetchFn: () => void
  isRefetching: boolean
  errorMessage: string
  userLocale: string
  userName: string
}

export const DashboardErrorIndicator = ({ refetchFn, errorMessage, isRefetching, userLocale, userName }: Props) => {
  return (
    <Screen header={<AppTopbar />} onRefresh={refetchFn} refreshing={isRefetching}>
      <DashboardHeader locale={userLocale} userName={userName} />
      <ErrorState message={errorMessage} onRetry={refetchFn} />
    </Screen>
  )
}
