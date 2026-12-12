import { router } from "expo-router"
import { useState } from "react"
import { SignOutService } from "@/infrastructure/http/services/auth/sign-out-service"

const useSignout = () => {
  const [isPending, setIsPending] = useState(false)

  const signout = async () => {
    const signOutService = new SignOutService()

    try {
      setIsPending(true)

      await signOutService.execute()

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
