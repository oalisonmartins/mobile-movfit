import { StyleSheet } from "react-native"

const DOT_SIZE = 10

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
