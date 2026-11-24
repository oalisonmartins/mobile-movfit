import {
  isGlassEffectAPIAvailable,
  isLiquidGlassAvailable,
} from "expo-glass-effect"
import { Platform } from "react-native"
import {
  type CSSTransitionProperties,
  cubicBezier,
  Easing,
} from "react-native-reanimated"

export const LABEL_FONT_SIZE = 10.5 as const

export const LABEL_LINE_HEIGHT = 12 as const

export const ACTIVE_STROKE_WIDTH = 2.2 as const

export const IDLE_STROKE_WIDTH = 1.8 as const

export const PLUS_ICON_SIZE = 28 as const

export const PLUS_STROKE_WIDTH = 2.4 as const

export const SUPPORTS_LIQUID_GLASS =
  Platform.OS === "ios" &&
  isLiquidGlassAvailable() &&
  isGlassEffectAPIAvailable()

export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

export const PILL_SLIDE_SPRING = { duration: 500, dampingRatio: 0.8 }

export const PILL_SETTLE_SPRING = { duration: 450, dampingRatio: 0.7 }

export const PILL_STRETCH = 1.18 as const

export const PRESS_TRANSITION = {
  transitionProperty: "transform",
  transitionDuration: "120ms",
  transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
} as const

export const TOGGLE_TRANSITION: CSSTransitionProperties = {
  transitionProperty: ["transform", "opacity"],
  transitionDuration: "220ms",
  transitionTimingFunction: cubicBezier(0.77, 0, 0.175, 1),
}
