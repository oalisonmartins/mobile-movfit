import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { CORRECT_BUTTON_HEIGHT } from "@/constants/auth/sent-email-card"
import { radii, sizes, spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface SentEmailCardProps {
  email: string
  correctLabel: string
  correctAccessibilityLabel: string
  onCorrect: () => void
}

export const SentEmailCard = ({
  email,
  correctLabel,
  correctAccessibilityLabel,
  onCorrect,
}: SentEmailCardProps) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const cardColors = colors.auth.sentEmail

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
        style={({ pressed }) => [
          styles.correctButton,
          { opacity: pressed ? motion.pressedOpacity : 1 },
        ]}
      >
        <Text variant="bodyStrong" tone="brand">
          {correctLabel}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  card: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    paddingVertical: spacing[1.5],
    paddingRight: spacing[1.5],
    paddingLeft: spacing[4],
    borderRadius: radii.tile,
    backgroundColor: theme.colors.auth.sentEmail.background,
  },
  email: {
    flex: 1,
  },
  correctButton: {
    height: CORRECT_BUTTON_HEIGHT,
    paddingHorizontal: spacing[3],
    justifyContent: "center",
  },
}))
