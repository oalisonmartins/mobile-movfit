import AsyncStorage from "@react-native-async-storage/async-storage"
import { authTokensKeys } from "@/constants/auth/tokens-keys"
import { protectedApi } from "@/lib/axios/protected-api"
import { publicApi } from "@/lib/axios/public-api"
import { queryClient } from "@/lib/query/client"
import { Tokens, useSession } from "@/stores/session"
import type { SocialCredential } from "@/types/social-sign-in"
import { toApiError } from "@/utils/to-api-error"
import { sessionService } from "./session-service"

interface SigninInput {
  email: string
  password: string
}

interface SignupInput {
  name: string
  email: string
  password: string
}

interface ForgotPasswordInput {
  email: string
}

interface ResetPasswordInput {
  token: string
  newPassword: string
}

export interface ChangePasswordInput {
  currentPassword: string
  newPassword: string
}

export const authService = {
  signin: async (input: SigninInput) => {
    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/signin", {
        email: input.email,
        password: input.password,
      })

      await sessionService.startSession(tokens)
    } catch (err) {
      useSession.getState().clearSession()
      throw toApiError(err)
    }
  },
  signup: async (input: SignupInput) => {
    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/signup", {
        name: input.name,
        email: input.email,
        password: input.password,
      })

      await sessionService.startSession(tokens)
    } catch (err) {
      useSession.getState().clearSession()
      throw toApiError(err)
    }
  },
  signinWithSocialProvider: async (credential: SocialCredential) => {
    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/social", {
        provider: credential.provider,
        identityToken: credential.identityToken,
        name: credential.name,
      })

      await sessionService.startSession(tokens)
    } catch (error) {
      useSession.getState().clearSession()
      throw toApiError(error)
    }
  },
  signout: async () => {
    const tokens = useSession.getState().tokens

    try {
      if (tokens) {
        await protectedApi.post("/auth/signout", {
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        })
      }
    } catch {
    } finally {
      await Promise.all([
        AsyncStorage.removeItem(authTokensKeys.accessToken),
        AsyncStorage.removeItem(authTokensKeys.refreshToken),
      ])
      useSession.getState().clearSession()
      queryClient.clear()
    }
  },
  forgotPassword: async (input: ForgotPasswordInput) => {
    try {
      await publicApi.post<void>("/auth/forgot-password", input)
    } catch (err) {
      throw toApiError(err)
    }
  },
  resetPassword: async (input: ResetPasswordInput) => {
    try {
      await publicApi.post<void>("/auth/reset-password", input)
    } catch (err) {
      throw toApiError(err)
    }
  },
  changePassword: async (input: ChangePasswordInput) => {
    try {
      const { data } = await protectedApi.patch<Tokens>(
        "/auth/change-password",
        input,
      )

      return data
    } catch (err) {
      throw toApiError(err)
    }
  },
}
