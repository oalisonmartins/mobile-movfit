import { onlineManager } from "@tanstack/react-query"
import { useEffect } from "react"
import { connectivityService } from "@/services/connectivity-service"
import { useConnectivity } from "@/stores/connectivity"

export const useConnectivitySync = () => {
  const setIsOnline = useConnectivity(({ actions }) => actions.setIsOnline)

  useEffect(
    () =>
      connectivityService.subscribe(isOnline => {
        setIsOnline(isOnline)
        onlineManager.setOnline(isOnline)
      }),
    [setIsOnline],
  )
}
