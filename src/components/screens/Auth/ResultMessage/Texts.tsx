import { StyleSheet, View } from "react-native"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"

type Props = {
  title: string
  message: string
}

export const Texts = ({ title, message }: Props) => {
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
