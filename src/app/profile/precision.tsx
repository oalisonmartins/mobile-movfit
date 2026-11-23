import usePrecision from "@/hooks/usePrecision"
import { PrecisionScreen } from "@/screens/precision"

const PrecisionContainer = () => {
  const precision = usePrecision()

  return <PrecisionScreen {...precision} />
}

export default PrecisionContainer
