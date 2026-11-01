import { Check } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { radii, sizes, spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"

type ChoiceCardProps = {
  label: string
  description?: string
  selected: boolean
  onPress: () => void
  mode?: "single" | "multi"
}

type IndicatorProps = {
  selected: boolean
}

const RadioIndicator = ({ selected }: IndicatorProps) => {
  const {
    colors: { choice },
  } = useTheme()

  return (
    <View style={[styles.radio, { borderColor: selected ? choice.selectedBorder : choice.border }]}>
      {selected ? <View style={[styles.radioDot, { backgroundColor: choice.radioDot }]} /> : null}
    </View>
  )
}

const CheckIndicator = ({ selected }: IndicatorProps) => {
  const {
    colors: { choice },
  } = useTheme()

  return (
    <View
      style={[
        styles.check,
        {
          borderColor: selected ? choice.selectedBorder : choice.border,
          backgroundColor: selected ? choice.checkBackground : "transparent",
        },
      ]}
    >
      {selected ? <Check size={sizes.icon.xs} color={choice.checkIcon} strokeWidth={3} /> : null}
    </View>
  )
}

export const ChoiceCard = ({ label, description, selected, onPress, mode = "single" }: ChoiceCardProps) => {
  const {
    colors: { choice },
  } = useTheme()

  const isSingle = mode === "single"

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={isSingle ? "radio" : "checkbox"}
      accessibilityState={isSingle ? { selected } : { checked: selected }}
      style={({ pressed }) => [
        styles.container,
        {
          borderColor: selected ? choice.selectedBorder : choice.border,
          backgroundColor: selected ? choice.selectedBackground : choice.background,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.text}>
        <Text variant="bodyStrong" color={selected ? choice.selectedLabel : choice.label}>
          {label}
        </Text>
        {description ? (
          <Text variant="caption" color={choice.description} style={styles.description}>
            {description}
          </Text>
        ) : null}
      </View>
      {isSingle ? <RadioIndicator selected={selected} /> : <CheckIndicator selected={selected} />}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: 56,
    paddingHorizontal: spacing[3.5],
    paddingVertical: spacing[2.5],
    borderRadius: radii.field,
    borderWidth: 1.5,
  },
  text: {
    flex: 1,
  },
  description: {
    marginTop: 2,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: radii.xs,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
})
