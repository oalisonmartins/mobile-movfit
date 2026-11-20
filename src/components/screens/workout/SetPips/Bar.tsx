import { Fragment } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import {
  SESSION_SETS_PIPS_COUNT,
  WEEKLY_SETS_RANGE,
} from "@/constants/training-volume"
import { Pip } from "./Pip"
import type { PipState, SetPipsVariant } from "./types"

const PIP_GAP = 2
const PIP_POSITIONS = Array.from(
  { length: WEEKLY_SETS_RANGE.max },
  (_, position) => position,
)
const GOAL_MARKER_WIDTH = 1
const GOAL_MARKER_HEIGHT = 14

type Props = {
  variant: SetPipsVariant
  done: number
  planned?: number
  gained?: number
}

const getPipState = (
  pipIndex: number,
  { done, planned = 0, gained = 0 }: Omit<Props, "variant">,
): PipState => {
  if (pipIndex < done - gained) return "done"
  if (pipIndex < done) return "gained"
  if (pipIndex < planned) return "planned"
  return "empty"
}

export const Bar = ({ variant, done, planned, gained }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const isGoal = variant === "goal"
  const pipsCount = isGoal ? WEEKLY_SETS_RANGE.max : SESSION_SETS_PIPS_COUNT
  const isGoalMet = isGoal && done >= WEEKLY_SETS_RANGE.min

  return (
    <View
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      style={{
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: PIP_GAP,
      }}
    >
      {PIP_POSITIONS.slice(0, pipsCount).map(pipIndex => (
        <Fragment key={pipIndex}>
          <Pip
            state={getPipState(pipIndex, {
              done,
              planned: isGoal ? planned : 0,
              gained,
            })}
            isGoalMet={isGoalMet}
          />
          {isGoal && pipIndex === WEEKLY_SETS_RANGE.min - 1 ? (
            <View
              style={{
                width: GOAL_MARKER_WIDTH,
                height: GOAL_MARKER_HEIGHT,
                backgroundColor: colors.workout.pips.goalMarker,
              }}
            />
          ) : null}
        </Fragment>
      ))}
    </View>
  )
}
