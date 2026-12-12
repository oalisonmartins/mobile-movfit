import { ChevronRight, Crown } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { CARD_RADIUS } from "@/constants/profile/pro-card"
import { fontSize, fonts, sizes, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"

interface ProCardProps {
  title: string
  description: string
  onPress: () => void
}

export const ProCard = ({ title, description, onPress }: ProCardProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const featured = colors.panel.featured

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        { opacity: pressed ? 0.9 : 1 },
      ]}
    >
      <Crown size={sizes.icon.lg} color={featured.title} />

      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>

        <Text variant="caption" color={featured.text}>
          {description}
        </Text>
      </View>

      <ChevronRight size={sizes.icon.md} color={featured.text} />
    </Pressable>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[4],
    borderRadius: CARD_RADIUS,
    backgroundColor: theme.colors.panel.featured.background,
  },
  texts: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: fontSize.md,
    color: theme.colors.panel.featured.title,
  },
}))
