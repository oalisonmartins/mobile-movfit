import {
  GoogleSignin,
  isCancelledResponse,
  isErrorWithCode,
  statusCodes,
} from "@react-native-google-signin/google-signin"
import * as AppleAuthentication from "expo-apple-authentication"
import { Platform } from "react-native"
import type { SocialCredential } from "@/types/social-sign-in"

const APPLE_CANCELED_ERROR_CODE = "ERR_REQUEST_CANCELED"

const isAppleCancellation = (error: unknown) =>
  error instanceof Error &&
  "code" in error &&
  error.code === APPLE_CANCELED_ERROR_CODE

const isGoogleCancellation = (error: unknown) =>
  isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED

const joinNameParts = (parts: (string | null | undefined)[]) => {
  const name = parts.filter(Boolean).join(" ").trim()

  return name.length > 0 ? name : undefined
}

const configureGoogleSignIn = () => {
  GoogleSignin.configure({
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
  })
}

const signInWithApple = async (): Promise<SocialCredential | null> => {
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

const signInWithGoogle = async (): Promise<SocialCredential | null> => {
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

const isAppleSignInAvailable = async () => {
  if (Platform.OS !== "ios") {
    return false
  }

  return AppleAuthentication.isAvailableAsync()
}

export const socialSignInService = {
  signInWithApple,
  signInWithGoogle,
  isAppleSignInAvailable,
}
