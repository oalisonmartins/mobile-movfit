import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/shared/text"
import { spacing } from "@/constants/theme"

interface AuthDividerProps {
  label: string
}

export const AuthDivider = ({ label }: AuthDividerProps) => {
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
      <View style={[styles.line, { backgroundColor: dividerColors.line }]} />

      <Text variant="sm" color={dividerColors.text}>
        {label}
      </Text>

      <View style={[styles.line, { backgroundColor: dividerColors.line }]} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  line: {
    flex: 1,
    height: StyleSheet.hairlineWidth * 2,
  },
})
