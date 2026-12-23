import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

interface AuthDividerProps {
  label: string
}

export function AuthDivider({ label }: AuthDividerProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  const dividerColors = colors.auth.divider

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.container}
    >
      <View style={styles.line} />

      <Text variant="sm" color={dividerColors.text}>
        {label}
      </Text>

      <View style={styles.line} />
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[3],
    },
    line: {
      flex: 1,
      height: StyleSheet.hairlineWidth * 2,
      backgroundColor: theme.colors.auth.divider.line,
    },
  }
})
