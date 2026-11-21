import useProgress from "@/hooks/useProgress"
import { ProgressScreen } from "@/screens/progress"

const ProgressContainer = () => {
  const progress = useProgress()

  return <ProgressScreen {...progress} />
}

export default ProgressContainer
