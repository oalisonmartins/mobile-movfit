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

export const SUPPORTS_LIQUID_GLASS =
  Platform.OS === "ios" &&
  isLiquidGlassAvailable() &&
  isGlassEffectAPIAvailable()

export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

export const PILL_SLIDE_SPRING = { duration: 500, dampingRatio: 0.8 }

export const PILL_SETTLE_SPRING = { duration: 450, dampingRatio: 0.7 }

export const PILL_STRETCH = 1.18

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
