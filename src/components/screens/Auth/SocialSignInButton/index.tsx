import { ActivityIndicator, Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fontSize, radii, sizes, spacing } from "@/constants/theme"
import type { SocialProvider } from "@/types/social-sign-in"
import { AppleLogo } from "./AppleLogo"
import { GoogleLogo } from "./GoogleLogo"

const LOGO_SIZE = 20

type Props = {
  provider: SocialProvider
  label: string
  onPress: () => void
  isLoading?: boolean
  isDisabled?: boolean
}

export const SocialSignInButton = ({
  provider,
  label,
  onPress,
  isLoading = false,
  isDisabled = false,
}: Props) => {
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
