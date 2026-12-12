import {
  ChevronLeft,
  Ellipsis,
  type LucideIcon,
  Pencil,
} from "lucide-react-native"
import { Pressable, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  COVER_ICON_SIZE,
  HERO_HEIGHT,
} from "@/constants/recipe-detail/recipe-hero"
import { motion, radii, sizes, spacing } from "@/constants/theme"
import { RecipeCover } from "@/presentation/components/screens/recipes/recipe-cover"
import { RECIPE_DETAIL_COPY } from "@/presentation/copies/screens/recipe-detail"

interface RecipeHeroProps {
  imageUrl: string | null
  category: string | null
  onBack: () => void
  onEdit: () => void
  onMore: () => void
}

export const RecipeHero = ({
  imageUrl,
  category,
  onBack,
  onEdit,
  onMore,
}: RecipeHeroProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { recipes } = colors

  const renderButton = (
    ButtonIcon: LucideIcon,
    accessibilityLabel: string,
    onPress: () => void,
  ) => (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: recipes.coverButton },
        pressed && styles.pressed,
      ]}
    >
      <ButtonIcon size={sizes.icon.lg} color={recipes.coverButtonIcon} />
    </Pressable>
  )

  return (
    <RecipeCover
      imageUrl={imageUrl}
      category={category}
      height={HERO_HEIGHT + insets.top}
      iconSize={COVER_ICON_SIZE}
    >
      <View style={[styles.bar, { top: insets.top + spacing[3] }]}>
        {renderButton(ChevronLeft, RECIPE_DETAIL_COPY.back, onBack)}

        <View style={styles.actions}>
          {renderButton(Pencil, RECIPE_DETAIL_COPY.edit, onEdit)}

          {renderButton(Ellipsis, RECIPE_DETAIL_COPY.more, onMore)}
        </View>
      </View>
    </RecipeCover>
  )
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    left: spacing[2],
    right: spacing[2],
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actions: {
    flexDirection: "row",
    gap: spacing[2],
  },
  button: {
    width: sizes.minTouch,
    height: sizes.minTouch,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
