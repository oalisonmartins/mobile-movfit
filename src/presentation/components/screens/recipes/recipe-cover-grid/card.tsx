import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BADGE_ICON_SIZE,
  CARD_WIDTH,
  COVER_HEIGHT,
  COVER_ICON_SIZE,
} from "@/presentation/constants/recipes/recipe-cover-grid"
import { RECIPES_COPY } from "@/presentation/copies/screens/recipes"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { motion, radii, spacing } from "@/shared/theme"
import { RecipeCover } from "../recipe-cover"

interface CardProps {
  name: string
  summary: string
  imageUrl: string | null
  category: string | null
  isInDiet: boolean
  accessibilityLabel: string
  onPress: () => void
}

export function Card({
  name,
  summary,
  imageUrl,
  category,
  isInDiet,
  accessibilityLabel,
  onPress,
}: CardProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { recipes } = colors

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => {
        return [
          styles.card,
          { backgroundColor: recipes.card },
          pressed && styles.pressed,
        ]
      }}
    >
      <RecipeCover
        imageUrl={imageUrl}
        category={category}
        height={COVER_HEIGHT}
        iconSize={COVER_ICON_SIZE}
      >
        {isInDiet && (
          <View
            style={[styles.badge, { backgroundColor: recipes.badgeBackground }]}
          >
            <Icon
              name="utensils"
              size={BADGE_ICON_SIZE}
              color={recipes.badgeIcon}
            />

            <Text variant="micro" color={recipes.badgeText}>
              {RECIPES_COPY.inDiet}
            </Text>
          </View>
        )}
      </RecipeCover>

      <View style={styles.texts}>
        <Text variant="bodyStrong" numberOfLines={2}>
          {name}
        </Text>

        <Text variant="caption" tone="muted" style={styles.summary}>
          {summary}
        </Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    borderRadius: radii.card,
    overflow: "hidden",
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  badge: {
    position: "absolute",
    top: spacing[2],
    left: spacing[2],
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
    paddingVertical: spacing[0.5],
    paddingHorizontal: spacing[2],
    borderRadius: radii.full,
  },
  texts: {
    paddingTop: spacing[2.5],
    paddingHorizontal: spacing[3],
    paddingBottom: spacing[3],
    gap: spacing[0.5],
  },
  summary: {
    fontVariant: ["tabular-nums"],
  },
})
