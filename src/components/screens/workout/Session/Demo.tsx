import { BookOpen, Film } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { useWorkoutSession } from "./context"

const DEMO_ASPECT_RATIO = 16 / 9

export const Demo = () => {
  const {
    theme: { colors, radii, sizes, spacing, shadows },
  } = useUnistyles()
  const { exercise, openGuide } = useWorkoutSession()
  const placeholder = colors.workout.run.imagePlaceholder

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Demonstração de ${exercise.name} indisponível no momento`}
      style={[
        styles.container,
        {
          borderRadius: radii["2xl"],
          borderColor: colors.surface.border,
          backgroundColor: placeholder.stripeA,
        },
      ]}
    >
      <View style={[styles.placeholder, { gap: spacing[1.5] }]}>
        <Film size={sizes.icon.lg} color={placeholder.label} />
        <Text variant="caption" color={placeholder.label}>
          Demonstração do exercício
        </Text>
      </View>

      <Pressable
        onPress={openGuide}
        accessibilityRole="button"
        accessibilityLabel={`Ver orientações de ${exercise.name}`}
        style={({ pressed }) => [
          styles.guideButton,
          shadows.card,
          {
            right: spacing[3],
            bottom: spacing[3],
            gap: spacing[1.5],
            height: sizes.button.sm,
            paddingHorizontal: spacing[3],
            borderRadius: radii.full,
            backgroundColor: colors.sheet.background,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
      >
        <BookOpen size={sizes.icon.sm} color={colors.text.brand} />
        <Text variant="label" tone="brand">
          Orientações
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    aspectRatio: DEMO_ASPECT_RATIO,
    borderWidth: 1,
    overflow: "hidden",
  },
  placeholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  guideButton: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
  },
})
