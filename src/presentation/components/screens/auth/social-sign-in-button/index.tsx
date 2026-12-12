import { ActivityIndicator, Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { LOGO_SIZE } from "@/constants/auth/social-sign-in-button"
import { fontSize, radii, sizes, spacing } from "@/constants/theme"
import type { SocialProvider } from "@/domain/types/social-sign-in"
import { Text } from "@/presentation/components/shared/text"
import { AppleLogo } from "./apple-logo"
import { GoogleLogo } from "./google-logo"

interface SocialSignInButtonProps {
  provider: SocialProvider
  label: string
  isLoading?: boolean
  isDisabled?: boolean
  onPress: () => void
}

export const SocialSignInButton = ({
  provider,
  label,
  isLoading = false,
  isDisabled = false,
  onPress,
}: SocialSignInButtonProps) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const { apple, google } = colors.auth.social
  const isApple = provider === "APPLE"
  const textColor = isApple ? apple.text : google.text

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled || isLoading}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      style={({ pressed }) => [
        styles.container,
        isApple
          ? { backgroundColor: apple.background }
          : {
              backgroundColor: google.background,
              borderColor: google.border,
              borderWidth: 1,
            },
        { opacity: pressed || isDisabled ? motion.pressedOpacity : 1 },
      ]}
    >
      {isLoading ? (
        <ActivityIndicator color={textColor} />
      ) : isApple ? (
        <AppleLogo size={LOGO_SIZE} color={apple.text} />
      ) : (
        <GoogleLogo size={LOGO_SIZE} />
      )}

      <Text variant="bodyStrong" color={textColor} style={styles.label}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    height: sizes.button.lg,
    borderRadius: radii.control,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[2.5],
    paddingHorizontal: spacing[6],
  },
  label: {
    fontSize: fontSize.lg,
  },
})
