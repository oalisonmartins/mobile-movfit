import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { useEmptyStateAlignment } from "@/shared/hooks/components/use-empty-state-alignment"
import { spacing } from "@/shared/theme"

interface HeadingProps {
  title: string
  description?: string
}

export function Heading({ title, description }: HeadingProps) {
  const alignment = useEmptyStateAlignment()
  const textAlign = alignment === "center" ? "center" : "left"

  return (
    <View style={styles.container}>
      <Text
        variant="pageTitle"
        accessibilityRole="header"
        style={{ textAlign }}
      >
        {title}
      </Text>

      {!!description && (
        <Text variant="bodyLg" tone="secondary" style={{ textAlign }}>
          {description}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
    paddingHorizontal: spacing[1],
  },
})
