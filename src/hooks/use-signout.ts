import { router } from "expo-router"
import { useState } from "react"
import { authService } from "@/services/auth-service"

const useSignout = () => {
  const [isPending, setIsPending] = useState(false)

  const signout = async () => {
    try {
      setIsPending(true)

      await authService.signout()
      router.replace("/(auth)/welcome")
    } finally {
      setIsPending(false)
    }
  }

  return {
    signout,
    isPending,
  }
}

export default useSignout
