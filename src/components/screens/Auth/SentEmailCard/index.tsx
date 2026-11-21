import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"

const CORRECT_BUTTON_HEIGHT = 40

type Props = {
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
}: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const cardColors = colors.auth.sentEmail

  return (
    <View style={[styles.card, { backgroundColor: cardColors.background }]}>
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

const styles = StyleSheet.create({
  card: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    paddingVertical: spacing[1.5],
    paddingRight: spacing[1.5],
    paddingLeft: spacing[4],
    borderRadius: radii.tile,
  },
  email: {
    flex: 1,
  },
  correctButton: {
    height: CORRECT_BUTTON_HEIGHT,
    paddingHorizontal: spacing[3],
    justifyContent: "center",
  },
})
