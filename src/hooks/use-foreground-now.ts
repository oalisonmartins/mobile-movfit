import { useEffect, useState } from "react"
import { AppState } from "react-native"

export const useForegroundNow = () => {
  const [foregroundNow, setForegroundNow] = useState(() => new Date())

  useEffect(() => {
    const appStateSubscription = AppState.addEventListener(
      "change",
      appState => {
        if (appState === "active") {
          setForegroundNow(new Date())
        }
      },
    )

    return () => appStateSubscription.remove()
  }, [])

  return foregroundNow
}
