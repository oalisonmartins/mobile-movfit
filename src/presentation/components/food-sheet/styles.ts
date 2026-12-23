import { StyleSheet } from "react-native-unistyles"
import { QUICK_ADD_SIZE } from "@/presentation/constants/food-sheet"

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  grow: {
    flex: 1,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  calories: {
    alignItems: "flex-end",
  },
  quickAdd: {
    width: QUICK_ADD_SIZE,
    height: QUICK_ADD_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})
