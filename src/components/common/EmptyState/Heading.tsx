import { StyleSheet, View } from "react-native"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"
import { useEmptyStateAlignment } from "./context"

type Props = {
  title: string
  description?: string
}

export const Heading = ({ title, description }: Props) => {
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
      {description ? (
        <Text variant="bodyLg" tone="secondary" style={{ textAlign }}>
          {description}
        </Text>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
    paddingHorizontal: spacing[1],
  },
})
