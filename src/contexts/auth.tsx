import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, ReactNode, use, useEffect, useState } from "react"
import { ApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { publicApi } from "@/lib/axios/public-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { Tokens, useSession } from "@/stores/session"
import { User } from "@/types/user"
import { toApiError } from "@/utils/to-api-error"

interface MeApiResponse {
  user: User
}

type SigninInput = {
  email: string
  password: string
}

type SignupInput = SigninInput & {
  name: string
}

type AuthContextData = {
  signup: (input: SignupInput) => Promise<void>
  signin: (input: SigninInput) => Promise<void>
  signout: () => Promise<void>
  isLoading: boolean
  isRestoring: boolean
}

export const AuthContext = createContext<AuthContextData>({} as AuthContextData)

type AuthProviderProps = {
  children: ReactNode
}

export const isIncompleteOnboarding = (error: unknown) => {
  return error instanceof ApiError && error.code === "INCOMPLETE_ONBOARDING"
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isRestoring, setIsRestoring] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const restore = async () => {
      const { tokens, clearSession } = useSession.getState()

      try {
        if (tokens) {
          const {
            data: { user: me },
          } = await protectedApi.get<MeApiResponse>("/users/me")

          queryClient.setQueryData(keys.users.me(), me)
        }
      } catch (err) {
        if (!isIncompleteOnboarding(toApiError(err))) {
          clearSession()
        }
      } finally {
        setIsRestoring(false)
      }
    }

    if (useSession.persist.hasHydrated()) {
      restore()
    } else {
      return useSession.persist.onFinishHydration(restore)
    }
  }, [])

  const startSession = async (tokens: Tokens) => {
    await Promise.all([
      AsyncStorage.setItem("@movfit:accessToken", tokens.accessToken),
      AsyncStorage.setItem("@movfit:refreshToken", tokens.refreshToken),
    ])

    try {
      const {
        data: { user: me },
      } = await publicApi.get<MeApiResponse>("/users/me", {
        headers: { Authorization: `Bearer ${tokens.accessToken}` },
      })

      queryClient.setQueryData(keys.users.me(), me)
      useSession.getState().setSession({ tokens })
    } catch (err) {
      const error = toApiError(err)

      if (!isIncompleteOnboarding(error)) {
        throw error
      }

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
        AsyncStorage.removeItem("@movfit:accessToken"),
        AsyncStorage.removeItem("@movfit:refreshToken"),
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
