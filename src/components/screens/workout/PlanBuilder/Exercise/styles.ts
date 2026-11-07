import { StyleSheet } from "react-native"
import { ACTION_SIZE, CODE_WIDTH } from "./constants"

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  flex: {
    flex: 1,
  },
  code: {
    width: CODE_WIDTH,
    textAlign: "center",
  },
  centered: {
    alignItems: "center",
  },
  action: {
    width: ACTION_SIZE,
    height: ACTION_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})
