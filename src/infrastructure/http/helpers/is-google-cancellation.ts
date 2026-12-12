import {
  isErrorWithCode,
  statusCodes,
} from "@react-native-google-signin/google-signin"

export function isGoogleCancellation(error: unknown) {
  return isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED
}
