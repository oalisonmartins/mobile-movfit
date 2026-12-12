import {
  GoogleSignin,
  isCancelledResponse,
} from "@react-native-google-signin/google-signin"
import * as AppleAuthentication from "expo-apple-authentication"
import type {
  SocialCredential,
  SocialProvider,
} from "@/domain/types/social-sign-in"
import { configureGoogleSignIn } from "@/infrastructure/http/helpers/configure-google-sign-in"
import { isAppleCancellation } from "@/infrastructure/http/helpers/is-apple-cancellation"
import { isGoogleCancellation } from "@/infrastructure/http/helpers/is-google-cancellation"
import { joinNameParts } from "@/infrastructure/http/helpers/join-name-parts"

export class GetSocialCredentialService {
  constructor(private readonly provider: SocialProvider) {}

  async execute(): Promise<SocialCredential | null> {
    if (this.provider === "APPLE") {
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
