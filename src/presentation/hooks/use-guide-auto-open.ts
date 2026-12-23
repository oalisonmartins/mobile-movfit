import { type NativeStackNavigationProp, useNavigation } from "expo-router"
import { useEffect, useState } from "react"
import { useWorkoutGuide } from "@/presentation/stores/workout-guide"

const GUIDE_AUTO_OPEN_DELAY_IN_MS = 400

export function useGuideAutoOpen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<Record<string, undefined>>>()
  const [isGuideOpen, setIsGuideOpen] = useState(false)
  const [hasEnteredScreen, setHasEnteredScreen] = useState(false)
  const hasSeenGuide = useWorkoutGuide(({ state }) => {
    return state.hasSeenGuide
  })
  const markGuideAsSeen = useWorkoutGuide(({ actions }) => {
    return actions.markGuideAsSeen
  })

  useEffect(() => {
    return navigation.addListener("transitionEnd", () => {
      setHasEnteredScreen(true)
    })
  }, [navigation])

  useEffect(() => {
    if (!hasEnteredScreen || hasSeenGuide) {
      return
    }

    const timeout = setTimeout(() => {
      setIsGuideOpen(true)
    }, GUIDE_AUTO_OPEN_DELAY_IN_MS)

    return () => {
      clearTimeout(timeout)
    }
  }, [hasEnteredScreen, hasSeenGuide])

  function openGuide() {
    setIsGuideOpen(true)
  }

  function closeGuide() {
    setIsGuideOpen(false)
    markGuideAsSeen()
  }

  return { isGuideOpen, openGuide, closeGuide }
}
