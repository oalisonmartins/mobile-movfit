import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { VALUE_FONT_SIZE } from "@/presentation/constants/recipe-detail/recipe-facts"
import { Text } from "@/shared/components/text"
import { fonts, radii, spacing } from "@/shared/theme"

type Fact = {
  key: string
  value: string
  label: string
  color: string
}

interface RecipeFactsProps {
  facts: Fact[]
}

export function RecipeFacts({ facts }: RecipeFactsProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { recipes } = colors

  return (
    <View style={[styles.card, { backgroundColor: recipes.card }]}>
      {facts.map((fact, factIndex) => {
        return (
          <View
            key={fact.key}
            accessible
            accessibilityLabel={`${fact.value} ${fact.label}`}
            style={[
              styles.fact,
              factIndex > 0 && {
                borderLeftWidth: 1,
                borderLeftColor: recipes.divider,
              },
            ]}
          >
            <Text style={styles.value} color={fact.color}>
              {fact.value}
            </Text>

            <Text variant="micro" tone="muted">
              {fact.label}
            </Text>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[1.5],
    borderRadius: radii["2xl"],
  },
  fact: {
    flex: 1,
    alignItems: "center",
    gap: spacing[0.5],
  },
  value: {
    fontFamily: fonts.extrabold,
    fontSize: VALUE_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
})
