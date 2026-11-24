import useTargetOverview from "@/hooks/screens/use-target-overview"
import { TargetOverviewScreen } from "@/screens/target-overview"

const TargetOverviewContainer = () => {
  const targetOverview = useTargetOverview()

  return <TargetOverviewScreen {...targetOverview} />
}

export default TargetOverviewContainer
