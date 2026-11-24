import useHydration from "@/hooks/screens/use-hydration"
import { HydrationScreen } from "@/screens/hydration"

const HydrationContainer = () => {
  const hydration = useHydration()

  return <HydrationScreen {...hydration} />
}

export default HydrationContainer
