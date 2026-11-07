import { AppTopbar } from "@/components/common/AppTopbar"
import { ScreenSkeleton } from "@/components/common/Feedback"
import { Screen } from "@/components/common/Layout"

export const DashboardSkeleton = () => {
  return (
    <Screen header={<AppTopbar showGreeting />}>
      <ScreenSkeleton cards={4} />
    </Screen>
  )
}
