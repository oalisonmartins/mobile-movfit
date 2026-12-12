import usePrecision from "@/presentation/hooks/screens/use-precision"
import { PrecisionScreen } from "@/presentation/screens/precision"

const PrecisionContainer = () => {
  const precision = usePrecision()

  return <PrecisionScreen {...precision} />
}

export default PrecisionContainer
