import useTargetOverview from "@/presentation/hooks/screens/use-target-overview"
import { TargetOverviewScreen } from "@/presentation/screens/target-overview"

const TargetOverviewContainer = () => {
  const targetOverview = useTargetOverview()

  return <TargetOverviewScreen {...targetOverview} />
}

export default TargetOverviewContainer
