import { StyleSheet } from "react-native-unistyles"
import { DOT_SIZE } from "@/presentation/constants/body-measurement/measurement-comparison"

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
  },
  label: {
    flexShrink: 1,
  },
  value: {
    flexGrow: 1,
    fontVariant: ["tabular-nums"],
  },
})
