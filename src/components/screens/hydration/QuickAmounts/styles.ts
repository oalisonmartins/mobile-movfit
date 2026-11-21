import { StyleSheet } from "react-native"
import { fonts, motion, radii } from "@/constants/theme"

const BUTTON_HEIGHT = 56
const LABEL_FONT_SIZE = 16

export const styles = StyleSheet.create({
  button: {
    flex: 1,
    height: BUTTON_HEIGHT,
    borderRadius: radii.tile,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  amountLabel: {
    fontFamily: fonts.extrabold,
    fontSize: LABEL_FONT_SIZE,
  },
  otherLabel: {
    fontFamily: fonts.bold,
    fontSize: LABEL_FONT_SIZE,
  },
})
