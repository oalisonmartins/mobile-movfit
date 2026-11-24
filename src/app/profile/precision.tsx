import usePrecision from "@/hooks/screens/use-precision"
import { PrecisionScreen } from "@/screens/precision"

const PrecisionContainer = () => {
  const precision = usePrecision()

  return <PrecisionScreen {...precision} />
}

export default PrecisionContainer
