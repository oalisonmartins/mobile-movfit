import { useUnistyles } from "react-native-unistyles"
import { AppleLogo } from "@/presentation/components/screens/auth/apple-logo"
import { GoogleLogo } from "@/presentation/components/screens/auth/google-logo"
import { LOGO_SIZE } from "@/shared/constants/logo-paths"
import { SocialProvider } from "@/shared/contracts/social-sign-in"

export function useSocialSignInButton(provider: SocialProvider) {
  const {
    theme: { colors, motion },
  } = useUnistyles()

  const { apple, google } = colors.auth.social

  const providers = {
    APPLE: {
      textColor: apple.text,
      logo: <AppleLogo size={LOGO_SIZE} color={apple.text} />,
    },
    GOOGLE: {
      textColor: google.text,
      logo: <GoogleLogo size={LOGO_SIZE} />,
    },
  } satisfies Record<SocialProvider, unknown>

  const { textColor, logo } = providers[provider]

  return {
    motion,
    textColor,
    Logo: logo,
  }
}
