import { usePrecision } from "@/presentation/hooks/screens/profile"
import { PrecisionScreen } from "@/presentation/screens/profile/precision"

export default function PrecisionContainer() {
  const precision = usePrecision()
  return <PrecisionScreen {...precision} />
}
