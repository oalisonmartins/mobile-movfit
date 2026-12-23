import { StyleSheet } from "react-native-unistyles"
import {
  BUTTON_HEIGHT,
  LABEL_FONT_SIZE,
} from "@/presentation/constants/hydration/quick-amounts"
import { fonts, motion, radii } from "@/shared/theme"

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
