import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import type { PipState } from "./types"

const PIP_WIDTH = 7
const PIP_HEIGHT = 12
const PIP_RADIUS = 2
const RING_WIDTH = 1.5

type Props = {
  state: PipState
  isGoalMet: boolean
}

export const Pip = ({ state, isGoalMet }: Props) => {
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
