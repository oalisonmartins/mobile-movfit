import { onlineManager } from "@tanstack/react-query"
import { useEffect } from "react"
import { connectivityService } from "@/infrastructure/device/connectivity-service"
import { useConnectivity } from "@/presentation/stores/connectivity"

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
