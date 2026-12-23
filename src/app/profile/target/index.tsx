import { useTargetOverview } from "@/presentation/hooks/screens/profile"
import { TargetOverviewScreen } from "@/presentation/screens/profile/target-overview"

export default function TargetOverviewContainer() {
  const targetOverview = useTargetOverview()
  return <TargetOverviewScreen {...targetOverview} />
}
