import {
  GoogleSignin,
  isCancelledResponse,
} from "@react-native-google-signin/google-signin"
import type { AxiosInstance } from "axios"
import * as AppleAuthentication from "expo-apple-authentication"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import { configureGoogleSignIn } from "@/infrastructure/http/helpers/configure-google-sign-in"
import { isAppleCancellation } from "@/infrastructure/http/helpers/is-apple-cancellation"
import { isGoogleCancellation } from "@/infrastructure/http/helpers/is-google-cancellation"
import { joinNameParts } from "@/infrastructure/http/helpers/join-name-parts"
import { publicApi } from "@/infrastructure/lib/axios/public-api"
import {
  ChangePasswordInput,
  ChangePasswordOutput,
  ForgotPasswordInput,
  ResetPasswordInput,
  SignInInput,
  SignUpInput,
  type Tokens,
} from "@/shared/contracts/inputs/auth"
import type { AuthRepository } from "@/shared/contracts/repositories/auth-repository"
import {
  type SocialCredential,
  SocialProvider,
} from "@/shared/contracts/social-sign-in"

export class HttpAuthRepository implements AuthRepository {
  constructor(private readonly api: AxiosInstance) {}

  async changePassword({
    currentPassword,
    newPassword,
  }: ChangePasswordInput): Promise<ChangePasswordOutput> {
    try {
      const { data: tokens } = await this.api.patch<Tokens>(
        "/auth/change-password",
        { currentPassword, newPassword },
      )
      return tokens
    } catch (err) {
      throw toApiError(err)
    }
  }

  async forgotPassword({ email }: ForgotPasswordInput): Promise<void> {
    try {
      await publicApi.post("/auth/forgot-password", {
        email,
      })
    } catch (err) {
      throw toApiError(err)
    }
  }

  async resetPassword({
    newPassword,
    token,
  }: ResetPasswordInput): Promise<void> {
    try {
      await publicApi.post("/auth/reset-password", {
        newPassword,
        token,
      })
    } catch (err) {
      throw toApiError(err)
    }
  }

  async signIn({ email, password }: SignInInput): Promise<Tokens> {
    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/signin", {
        email,
        password,
      })
      return tokens
    } catch (err) {
      throw toApiError(err)
    }
  }

  async signUp({ name, email, password }: SignUpInput): Promise<Tokens> {
    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/signup", {
        name,
        email,
        password,
      })
      return tokens
    } catch (err) {
      throw toApiError(err)
    }
  }

  async socialSignIn(credential: SocialCredential): Promise<Tokens> {
    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/social", {
        name: credential.name,
        provider: credential.provider,
        identityToken: credential.identityToken,
      })
      return tokens
    } catch (error) {
      throw toApiError(error)
    }
  }

  async signOut(tokens: Tokens): Promise<void> {
    await this.api.post("/auth/signout", tokens)
  }

  async getSocialCredential(
    provider: SocialProvider,
  ): Promise<SocialCredential | null> {
    if (provider === "APPLE") {
      return this.getAppleProvider()
    }
    return this.getGoogleProvider()
  }

  protected async getAppleProvider(): Promise<SocialCredential | null> {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      })

      if (!credential.identityToken) {
        throw new Error("Apple did not return an identity token")
      }

      return {
        provider: "APPLE",
        identityToken: credential.identityToken,
        name: joinNameParts([
          credential.fullName?.givenName,
          credential.fullName?.familyName,
        ]),
      }
    } catch (error) {
      if (isAppleCancellation(error)) {
        return null
      }
      throw error
    }
  }

  protected async getGoogleProvider(): Promise<SocialCredential | null> {
    configureGoogleSignIn()

    try {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true })

      const response = await GoogleSignin.signIn()

      if (isCancelledResponse(response)) {
        return null
      }

      if (!response.data.idToken) {
        throw new Error("Google did not return an identity token")
      }

      return {
        provider: "GOOGLE",
        identityToken: response.data.idToken,
        name: joinNameParts([response.data.user.name]),
      }
    } catch (error) {
      if (isGoogleCancellation(error)) {
        return null
      }

      throw error
    }
  }
}
