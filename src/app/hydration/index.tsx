import useHydration from "@/presentation/hooks/screens/use-hydration"
import { HydrationScreen } from "@/presentation/screens/hydration"

const HydrationContainer = () => {
  const hydration = useHydration()

  return <HydrationScreen {...hydration} />
}

export default HydrationContainer
