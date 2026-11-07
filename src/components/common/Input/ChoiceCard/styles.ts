import { StyleSheet } from "react-native"
import { radii, spacing } from "@/constants/theme"

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: 56,
    paddingHorizontal: spacing[3.5],
    paddingVertical: spacing[2.5],
    borderRadius: radii.field,
    borderWidth: 1.5,
  },
  text: {
    flex: 1,
  },
  description: {
    marginTop: 2,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: radii.xs,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
})
