import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { CORRECT_BUTTON_HEIGHT } from "@/presentation/constants/auth/sent-email-card"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { sizes } from "@/shared/theme"

interface SentEmailCardProps {
  email: string
  correctLabel: string
  correctAccessibilityLabel: string
  onCorrect: () => void
}

export function SentEmailCard({
  email,
  correctLabel,
  correctAccessibilityLabel,
  onCorrect,
}: SentEmailCardProps) {
  const {
    theme: { colors, spacing, motion },
  } = useUnistyles()

  const cardColors = colors.auth.sentEmail
  function buttonStyle(pressed: boolean) {
    return {
      opacity: pressed ? motion.pressedOpacity : 1,
    }
  }

  return (
    <View style={styles.card}>
      <Icon name="mail" size={sizes.icon.md} color={cardColors.icon} />

      <Text variant="bodyStrong" numberOfLines={1} style={styles.email}>
        {email}
      </Text>

      <Pressable
        onPress={onCorrect}
        accessibilityRole="button"
        accessibilityLabel={correctAccessibilityLabel}
        hitSlop={spacing[1]}
        style={({ pressed }) => {
          return [styles.correctButton, buttonStyle(pressed)]
        }}
      >
        <Text variant="bodyStrong" tone="brand">
          {correctLabel}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    card: {
      alignSelf: "stretch",
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing[2.5],
      paddingVertical: theme.spacing[1.5],
      paddingRight: theme.spacing[1.5],
      paddingLeft: theme.spacing[4],
      borderRadius: theme.radii.tile,
      backgroundColor: theme.colors.auth.sentEmail.background,
    },
    email: {
      flex: 1,
    },
    correctButton: {
      height: CORRECT_BUTTON_HEIGHT,
      paddingHorizontal: theme.spacing[3],
      justifyContent: "center",
    },
  }
})
