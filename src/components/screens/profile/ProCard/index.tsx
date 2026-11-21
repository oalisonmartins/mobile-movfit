import { ChevronRight, Crown } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fontSize, fonts, sizes, spacing } from "@/constants/theme"

const CARD_RADIUS = 22

type Props = {
  title: string
  description: string
  onPress: () => void
}

export const ProCard = ({ title, description, onPress }: Props) => {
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
        { backgroundColor: featured.background, opacity: pressed ? 0.9 : 1 },
      ]}
    >
      <Crown size={sizes.icon.lg} color={featured.title} />
      <View style={styles.texts}>
        <Text style={[styles.title, { color: featured.title }]}>{title}</Text>
        <Text variant="caption" color={featured.text}>
          {description}
        </Text>
      </View>
      <ChevronRight size={sizes.icon.md} color={featured.text} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[4],
    borderRadius: CARD_RADIUS,
  },
  texts: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: fontSize.md,
  },
})
