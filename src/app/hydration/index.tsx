import useHydration from "@/hooks/useHydration"
import { HydrationScreen } from "@/screens/hydration"

const HydrationContainer = () => {
  const hydration = useHydration()

  return <HydrationScreen {...hydration} />
}

export default HydrationContainer
