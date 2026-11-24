import { type NativeStackNavigationProp, useNavigation } from "expo-router"
import { useEffect, useState } from "react"
import { useHydratedWorkoutGuide } from "@/hooks/workout-guide/use-hydrated-workout-guide"
import { useWorkoutGuide } from "@/stores/workout-guide"

const GUIDE_AUTO_OPEN_DELAY_IN_MS = 400

export const useGuideAutoOpen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<Record<string, undefined>>>()
  const [isGuideOpen, setIsGuideOpen] = useState(false)
  const [hasEnteredScreen, setHasEnteredScreen] = useState(false)
  const hasSeenGuide = useWorkoutGuide(({ state }) => state.hasSeenGuide)
  const hasHydratedGuide = useHydratedWorkoutGuide()
  const markGuideAsSeen = useWorkoutGuide(
    ({ actions }) => actions.markGuideAsSeen,
  )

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
