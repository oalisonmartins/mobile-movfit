import { AppTopbar } from "@/components/AppTopbar"
import { ScreenSkeleton } from "@/components/Feedback"
import { Screen } from "@/components/Layout"

export const DashboardSkeleton = () => {
  return (
    <Screen header={<AppTopbar showGreeting />}>
      <ScreenSkeleton cards={4} />
    </Screen>
  )
}
