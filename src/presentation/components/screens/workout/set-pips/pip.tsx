import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import {
  PIP_HEIGHT,
  PIP_RADIUS,
  PIP_WIDTH,
  RING_WIDTH,
} from "@/presentation/constants/workout/set-pips"
import type { PipState } from "./types"

interface PipProps {
  state: PipState
  isGoalMet: boolean
}

export function Pip({ state, isGoalMet }: PipProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const pips = colors.workout.pips
  const filledColor = isGoalMet ? pips.goalMet : pips.done

  const backgroundColor = {
    empty: pips.empty,
    planned: pips.plannedBackground,
    done: filledColor,
    gained: filledColor,
  }[state]

  const borderColor =
    state === "planned"
      ? pips.plannedBorder
      : state === "gained"
        ? isGoalMet
          ? pips.gainedGoalRing
          : pips.gainedRing
        : undefined

  return (
    <View
      style={{
        width: PIP_WIDTH,
        minWidth: PIP_WIDTH / 2,
        flexShrink: 1,
        height: PIP_HEIGHT,
        borderRadius: PIP_RADIUS,
        backgroundColor,
        borderWidth: borderColor ? RING_WIDTH : 0,
        borderColor,
      }}
    />
  )
}
