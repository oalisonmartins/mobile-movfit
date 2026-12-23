import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { useOptionCard } from "@/shared/hooks/components/use-option-card"

interface DescriptionProps {
  children: string
}

export function Description({ children }: DescriptionProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { isSelected, layout } = useOptionCard()

  if (layout === "compact") {
    return (
      <Text
        variant="caption"
        color={isSelected ? colors.palette.brandInk : colors.text.muted}
        style={styles.compact}
      >
        {children}
      </Text>
    )
  }

  if (layout === "row") {
    return (
      <Text variant="sm" tone="muted">
        {children}
      </Text>
    )
  }

  return (
    <Text variant="sm" tone="secondary">
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  compact: {
    textAlign: "center",
  },
})
