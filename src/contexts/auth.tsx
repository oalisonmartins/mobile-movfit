import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, ReactNode, use, useEffect, useState } from "react"
import { authTokensKeys } from "@/constants/auth/tokens-keys"
import { protectedApi } from "@/lib/axios/protected-api"
import { publicApi } from "@/lib/axios/public-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { Tokens, useSession } from "@/stores/session"
import { User } from "@/types/user"
import { isIncompleteOnboardingError } from "@/utils/is-incomplete-onboarding-error"
import { toApiError } from "@/utils/to-api-error"

interface MeApiResponse {
  user: User
}

interface SigninInput {
  email: string
  password: string
}

interface SignupInput extends SigninInput {
  name: string
}

interface ContextData {
  signup: (input: SignupInput) => Promise<void>
  signin: (input: SigninInput) => Promise<void>
  signout: () => Promise<void>
  isLoading: boolean
  isRestoring: boolean
}

export const AuthContext = createContext<ContextData>({} as ContextData)

interface ProviderProps {
  children: ReactNode
}

export const AuthProvider = ({ children }: ProviderProps) => {
  const [isRestoring, setIsRestoring] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const restoreSession = async () => {
      const { tokens, clearSession } = useSession.getState()

      try {
        if (tokens) {
          const {
            data: { user: me },
          } = await protectedApi.get<MeApiResponse>("/users/me")

          queryClient.setQueryData(keys.users.me(), me)
        }
      } catch (err) {
        if (!isIncompleteOnboardingError(toApiError(err))) clearSession()
      } finally {
        setIsRestoring(false)
      }
    }

    if (useSession.persist.hasHydrated()) {
      restoreSession()
    } else {
      return useSession.persist.onFinishHydration(restoreSession)
    }
  }, [])

  const startSession = async (tokens: Tokens) => {
    await Promise.all([
      AsyncStorage.setItem(authTokensKeys.accessToken, tokens.accessToken),
      AsyncStorage.setItem(authTokensKeys.refreshToken, tokens.refreshToken),
    ])

    try {
      // Ao iniciar a sessão, protectedApi não pode ser usada pois useSession ainda não possui nenhum dado de sessão.
      const {
        data: { user: me },
      } = await publicApi.get<MeApiResponse>("/users/me", {
        headers: { Authorization: `Bearer ${tokens.accessToken}` },
      })

      queryClient.setQueryData(keys.users.me(), me)
      useSession.getState().setSession({ tokens })
    } catch (err) {
      const error = toApiError(err)

      if (!isIncompleteOnboardingError(error)) throw error

      useSession.getState().setTokens(tokens)
    }
  }

  const signup = async (input: SignupInput) => {
    setIsLoading(true)

    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/signup", {
        name: input.name,
        email: input.email,
        password: input.password,
      })

      await startSession(tokens)
    } catch (err) {
      useSession.getState().clearSession()

      throw toApiError(err)
    } finally {
      setIsLoading(false)
    }
  }

  const signin = async (input: SigninInput) => {
    setIsLoading(true)

    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/signin", {
        email: input.email,
        password: input.password,
      })

      await startSession(tokens)
    } catch (err) {
      useSession.getState().clearSession()

      throw toApiError(err)
    } finally {
      setIsLoading(false)
    }
  }

  const signout = async () => {
    setIsLoading(true)
    const refreshToken = useSession.getState().tokens?.refreshToken

    try {
      if (refreshToken) await protectedApi.post("/auth/signout", { refreshToken })
    } catch {
    } finally {
      await Promise.all([
        AsyncStorage.removeItem(authTokensKeys.accessToken),
        AsyncStorage.removeItem(authTokensKeys.refreshToken),
      ])

      useSession.getState().clearSession()
      queryClient.clear()

      setIsLoading(false)
    }
  }

  return (
    <AuthContext
      value={{
        signup,
        signin,
        signout,
        isLoading,
        isRestoring,
      }}
    >
      {children}
    </AuthContext>
  )
}

export const useAuth = () => use(AuthContext)
