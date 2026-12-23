import { onlineManager } from "@tanstack/react-query"
import { useEffect } from "react"
import { connectivityController } from "@/application/controllers/connectivity-controller"
import { useConnectivity } from "@/presentation/stores/connectivity"

export function useConnectivitySync() {
  const setIsOnline = useConnectivity(({ actions }) => {
    return actions.setIsOnline
  })

  useEffect(() => {
    return connectivityController.subscribe(isOnline => {
      setIsOnline(isOnline)
      onlineManager.setOnline(isOnline)
    })
  }, [setIsOnline])
}
