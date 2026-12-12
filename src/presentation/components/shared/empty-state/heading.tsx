import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"
import { useEmptyStateAlignment } from "./context"

interface HeadingProps {
  title: string
  description?: string
}

export const Heading = ({ title, description }: HeadingProps) => {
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
