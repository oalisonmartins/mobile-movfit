import { protectedApi } from "@/lib/axios/protected-api"
import { publicApi } from "@/lib/axios/public-api"
import { useSession } from "@/stores/session"
import { Tokens } from "@/stores/session/types"
import type { SocialCredential } from "@/types/social-sign-in"
import { toApiError } from "@/utils/api/to-api-error"
import { localUserDataService } from "./local-user-data-service"
import { sessionService } from "./session-service"
import { workoutSessionService } from "./workout-session-service"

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
  currentPassword?: string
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
      useSession.getState().actions.clearSession()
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
      useSession.getState().actions.clearSession()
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
      useSession.getState().actions.clearSession()
      throw toApiError(error)
    }
  },
  signout: async () => {
    const { tokens } = useSession.getState().state

    try {
      if (tokens) {
        await workoutSessionService.syncPending()
        await protectedApi.post("/auth/signout", {
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        })
      }
    } catch {
    } finally {
      await localUserDataService.clear()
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
