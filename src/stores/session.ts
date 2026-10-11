import { create } from "zustand"

import { setSessionHandlers, tokenStorage } from "@/api/client"
import { keys } from "@/api/keys"
import { queryClient } from "@/api/queryClient"
import type { Tokens } from "@/api/types"

type Status = "loading" | "signedOut" | "signedIn"

interface SessionState {
  status: Status
  bootstrap: () => Promise<void>
  signIn: (tokens: Tokens) => Promise<void>
  signOut: () => Promise<void>
}

export const useSession = create<SessionState>()(set => ({
  status: "loading",
  bootstrap: async () => {
    const tokens = await tokenStorage.load()
    set({ status: tokens ? "signedIn" : "signedOut" })
  },
  signIn: async tokens => {
    await tokenStorage.set(tokens)
    set({ status: "signedIn" })
  },
  signOut: async () => {
    await tokenStorage.clear()
    set({ status: "signedOut" })
    queryClient.clear()
  },
}))

// O client HTTP avisa quando a sessão cai (401 sem refresh possível)
setSessionHandlers({
  onSignedOut: () => {
    useSession.setState({ status: "signedOut" })
    queryClient.clear()
  },
  onIncompleteOnboarding: () => queryClient.invalidateQueries({ queryKey: keys.onboardingStatus }),
})
