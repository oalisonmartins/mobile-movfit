import { onlineManager } from "@tanstack/react-query"
import { useEffect } from "react"
import { connectivityService } from "@/services/connectivity-service"
import { useConnectivityStore } from "@/stores/connectivity"

export const useConnectivitySync = () => {
  const setIsOnline = useConnectivityStore(state => state.setIsOnline)

  useEffect(
    () =>
      connectivityService.subscribe(isOnline => {
        setIsOnline(isOnline)
        onlineManager.setOnline(isOnline)
      }),
    [setIsOnline],
  )
}
