import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"

export const Handle = () => {
  const { colors, spacing, sizes } = useTheme()

  return (
    <View
      style={[
        styles.container,
        {
          width: sizes.sheet.handleWidth,
          height: sizes.sheet.handleHeight,
          borderRadius: sizes.sheet.handleHeight,
          backgroundColor: colors.sheet.handle,
          marginBottom: spacing[3.5],
        },
      ]}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
  },
})
