import { type NativeStackNavigationProp, useNavigation } from "expo-router"
import { useEffect, useState } from "react"
import { useTrainingGuideStore } from "@/stores/training-guide"

const GUIDE_AUTO_OPEN_DELAY_IN_MS = 400

export const useGuideAutoOpen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<Record<string, undefined>>>()
  const [isGuideOpen, setIsGuideOpen] = useState(false)
  const [hasEnteredScreen, setHasEnteredScreen] = useState(false)
  const hasSeenGuide = useTrainingGuideStore(state => state.hasSeenGuide)
  const hasHydratedGuide = useTrainingGuideStore(state => state.hasHydrated)
  const markGuideAsSeen = useTrainingGuideStore(state => state.markGuideAsSeen)

  useEffect(() => {
    return navigation.addListener("transitionEnd", () =>
      setHasEnteredScreen(true),
    )
  }, [navigation])

  useEffect(() => {
    if (!hasEnteredScreen || !hasHydratedGuide || hasSeenGuide) return

    const timeout = setTimeout(
      () => setIsGuideOpen(true),
      GUIDE_AUTO_OPEN_DELAY_IN_MS,
    )

    return () => clearTimeout(timeout)
  }, [hasEnteredScreen, hasHydratedGuide, hasSeenGuide])

  const openGuide = () => setIsGuideOpen(true)

  const closeGuide = () => {
    setIsGuideOpen(false)
    markGuideAsSeen()
  }

  return { isGuideOpen, openGuide, closeGuide }
}
