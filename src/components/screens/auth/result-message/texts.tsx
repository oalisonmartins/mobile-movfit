import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/components/shared/text"
import { spacing } from "@/constants/theme"

interface TextsProps {
  title: string
  message: string
}

export const Texts = ({ title, message }: TextsProps) => {
  return (
    <View style={styles.container}>
      <Text variant="pageTitle" accessibilityRole="header" style={styles.text}>
        {title}
      </Text>

      <Text variant="bodyLg" tone="secondary" style={styles.text}>
        {message}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  text: {
    textAlign: "center",
  },
})
