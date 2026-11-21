import { X } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { fonts, sizes, spacing } from "@/constants/theme"

const BADGE_SIZE = 44
const BADGE_RADIUS = 14
const BADGE_FONT_SIZE = 18
const TITLE_FONT_SIZE = 20

type Props = {
  label: string
  title: string
  description: string
  badgeColor: string
  badgeBackground: string
  closeLabel: string
  onClose: () => void
}

export const Header = ({
  label,
  title,
  description,
  badgeColor,
  badgeBackground,
  closeLabel,
  onClose,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <View
        importantForAccessibility="no-hide-descendants"
        style={[styles.badge, { backgroundColor: badgeBackground }]}
      >
        <Text color={badgeColor} style={styles.badgeText}>
          {label}
        </Text>
      </View>
      <View style={styles.texts}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        <Text
          variant="sm"
          tone="muted"
          numberOfLines={2}
          style={styles.tabular}
        >
          {description}
        </Text>
      </View>
      <IconButton
        icon={X}
        tone="track"
        size={sizes.button.sm}
        iconColor={colors.text.primary}
        accessibilityLabel={closeLabel}
        onPress={onClose}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  badge: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontFamily: fonts.extrabold,
    fontSize: BADGE_FONT_SIZE,
  },
  texts: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: TITLE_FONT_SIZE,
    lineHeight: TITLE_FONT_SIZE + spacing[1],
  },
  tabular: {
    fontVariant: ["tabular-nums"],
  },
})
