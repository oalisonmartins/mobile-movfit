import { ActivityIndicator, Pressable } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { useSocialSignInButton } from "@/presentation/hooks/components/use-social-sign-in-button"
import { Text } from "@/shared/components/text"
import type { SocialProvider } from "@/shared/contracts/social-sign-in"
import { fontSize, radii, sizes, spacing } from "@/shared/theme"

interface SocialSignInButtonProps {
  provider: SocialProvider
  label: string
  isLoading?: boolean
  isDisabled?: boolean
  onPress: () => void
}

export function SocialSignInButton({
  provider,
  label,
  isLoading = false,
  isDisabled = false,
  onPress,
}: SocialSignInButtonProps) {
  const { Logo, motion, textColor } = useSocialSignInButton(provider)

  styles.useVariants({ provider })

  const disabled = isDisabled || isLoading
  function buttonStyle(pressed: boolean) {
    return {
      opacity: pressed || disabled ? motion.pressedOpacity : 1,
    }
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, busy: isLoading }}
      style={({ pressed }) => {
        return [styles.container, buttonStyle(pressed)]
      }}
    >
      {isLoading ? <ActivityIndicator color={textColor} /> : Logo}

      <Text variant="bodyStrong" color={textColor} style={styles.label}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      height: sizes.button.lg,
      borderRadius: radii.control,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: spacing[2.5],
      paddingHorizontal: spacing[6],
      variants: {
        provider: {
          APPLE: {
            backgroundColor: theme.colors.auth.social.apple.background,
          },
          GOOGLE: {
            backgroundColor: theme.colors.auth.social.google.background,
            borderColor: theme.colors.auth.social.google.border,
            borderWidth: 1,
          },
        },
      },
    },
    label: {
      fontSize: fontSize.lg,
    },
  }
})
