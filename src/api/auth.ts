import { useMutation } from "@tanstack/react-query"

import { useSession } from "@/stores/session"
import { api, tokenStorage } from "./client"
import { mockDelay } from "./mocks"
import type { SigninInput, SignupInput, Tokens } from "./types"

export const signin = async (input: SigninInput) => (await api.post<Tokens>("/auth/signin", input)).data
export const signup = async (input: SignupInput) => (await api.post<Tokens>("/auth/signup", input)).data

export const signout = async () => {
  const tokens = tokenStorage.get()
  if (!tokens) return
  await api.post("/auth/signout", tokens).catch(() => null)
}

export const useSignin = () => {
  const signIn = useSession(s => s.signIn)
  return useMutation({ mutationFn: signin, onSuccess: signIn })
}

export const useSignup = () => {
  const signIn = useSession(s => s.signIn)
  return useMutation({ mutationFn: signup, onSuccess: signIn })
}

export const useSignout = () => {
  const signOut = useSession(s => s.signOut)
  return useMutation({ mutationFn: signout, onSettled: signOut })
}

// TODO(api): não existe endpoint de recuperação de senha
export const useForgotPassword = () => useMutation({ mutationFn: (_email: string) => mockDelay(null) })

// TODO(api): não existe endpoint de troca de senha
export const useChangePassword = () =>
  useMutation({ mutationFn: (_input: { currentPassword: string; newPassword: string }) => mockDelay(null) })

// TODO(api): não existe endpoint de exclusão de conta
export const useDeleteAccount = () => {
  const signOut = useSession(s => s.signOut)
  return useMutation({ mutationFn: () => mockDelay(null), onSuccess: signOut })
}
