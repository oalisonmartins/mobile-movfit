import { useHydration } from "@/presentation/hooks/screens/hydration"
import { HydrationScreen } from "@/presentation/screens/hydration/hydration"

export default function HydrationContainer() {
  const hydration = useHydration()
  return <HydrationScreen {...hydration} />
}
