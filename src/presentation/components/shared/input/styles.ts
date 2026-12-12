import { StyleSheet } from "react-native-unistyles"
import { fontSize, fonts, radii, sizes, spacing } from "@/constants/theme"

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    padding: 2,
    borderRadius: radii.field,
    borderWidth: 1,
  },
  button: {
    width: sizes.minTouch,
    height: sizes.minTouch,
    borderRadius: radii.control,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[1],
  },
  input: {
    minWidth: 48,
    paddingVertical: 0,
    textAlign: "center",
    fontFamily: fonts.extrabold,
    fontSize: fontSize.lg,
  },
})
