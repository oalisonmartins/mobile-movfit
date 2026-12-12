import { StyleSheet } from "react-native-unistyles"
import { radii, sizes, spacing } from "@/constants/theme"

export const styles = StyleSheet.create({
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    height: sizes.input.height,
    paddingHorizontal: sizes.input.paddingX,
    borderRadius: radii.field,
    borderWidth: 1,
  },
  value: {
    flex: 1,
  },
  list: {
    maxHeight: 380,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    minHeight: 52,
    borderBottomWidth: 1,
  },
  optionText: {
    flex: 1,
  },
})
