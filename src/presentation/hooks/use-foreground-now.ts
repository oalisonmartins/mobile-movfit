import { useEffect, useState } from "react"
import { AppState } from "react-native"

export function useForegroundNow() {
  const [foregroundNow, setForegroundNow] = useState(() => {
    return new Date()
  })

  useEffect(() => {
    const appStateSubscription = AppState.addEventListener(
      "change",
      appState => {
        if (appState === "active") {
          setForegroundNow(new Date())
        }
      },
    )

    return () => {
      appStateSubscription.remove()
    }
  }, [])

  return foregroundNow
}
