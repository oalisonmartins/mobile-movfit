import {
  isErrorWithCode,
  statusCodes,
} from "@react-native-google-signin/google-signin"
import {
  GOOGLE_DEVELOPER_ERROR_CODE,
  GOOGLE_NETWORK_ERROR_CODE,
} from "@/presentation/constants/social-sign-in"
import { SOCIAL_SIGN_IN_COPY } from "@/presentation/copies/screens/social-sign-in"
import { ApiError } from "@/shared/errors/api-error"

export function resolveSocialSignInErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    return error.message
  }

  if (!isErrorWithCode(error)) {
    return SOCIAL_SIGN_IN_COPY.genericError
  }

  switch (error.code) {
    case statusCodes.PLAY_SERVICES_NOT_AVAILABLE: {
      return SOCIAL_SIGN_IN_COPY.playServicesUnavailable
    }
    case statusCodes.IN_PROGRESS: {
      return SOCIAL_SIGN_IN_COPY.inProgress
    }
    case GOOGLE_DEVELOPER_ERROR_CODE: {
      return SOCIAL_SIGN_IN_COPY.googleMisconfigured
    }
    case GOOGLE_NETWORK_ERROR_CODE: {
      return SOCIAL_SIGN_IN_COPY.networkError
    }
    default: {
      return SOCIAL_SIGN_IN_COPY.errorWithCode(String(error.code))
    }
  }
}
