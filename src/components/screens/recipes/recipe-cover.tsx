import { Image } from "expo-image"
import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/shared/icon"
import {
  isRecipeCategory,
  RECIPE_CATEGORY_VISUALS,
  UNCATEGORIZED_RECIPE_VISUAL,
} from "@/constants/recipe-categories"

interface RecipeCoverProps {
  children?: ReactNode
  imageUrl: string | null
  category: string | null
  height: number
  iconSize: number
}

export const RecipeCover = ({
  children,
  imageUrl,
  category,
  height,
  iconSize,
}: RecipeCoverProps) => {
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
