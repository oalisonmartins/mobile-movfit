import { Image } from "expo-image"
import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { isRecipeCategory } from "@/application/adapters/recipe"
import {
  RECIPE_CATEGORY_VISUALS,
  UNCATEGORIZED_RECIPE_VISUAL,
} from "@/presentation/constants/recipe-category-visuals"
import { Icon } from "@/shared/components/icon"

interface RecipeCoverProps {
  children?: ReactNode
  imageUrl: string | null
  category: string | null
  height: number
  iconSize: number
}

export function RecipeCover({
  children,
  imageUrl,
  category,
  height,
  iconSize,
}: RecipeCoverProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const visual = isRecipeCategory(category)
    ? RECIPE_CATEGORY_VISUALS[category]
    : UNCATEGORIZED_RECIPE_VISUAL
  const tone = colors.tones[visual.tone]

  return (
    <View
      style={[styles.cover, { height, backgroundColor: tone.soft }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
      ) : (
        <Icon name={visual.icon} size={iconSize} color={tone.dot} />
      )}

      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  cover: {
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
})
