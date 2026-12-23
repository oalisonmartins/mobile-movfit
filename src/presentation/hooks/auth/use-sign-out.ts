import { router } from "expo-router"
import { useState } from "react"
import { authController } from "@/application/controllers/auth-controller"

export function useSignOut() {
  const [isPending, setIsPending] = useState(false)

  async function signOut() {
    try {
      setIsPending(true)

      await authController.signOut()

      router.replace("/(auth)/welcome")
    } finally {
      setIsPending(false)
    }
  }

  return {
    signOut,
    isPending,
  }
}
