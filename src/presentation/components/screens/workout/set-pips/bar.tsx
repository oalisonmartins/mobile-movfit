import { Fragment } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { WEEKLY_SETS_RANGE } from "@/application/adapters/workout"
import {
  GOAL_MARKER_HEIGHT,
  GOAL_MARKER_WIDTH,
  PIP_GAP,
  PIP_POSITIONS,
} from "@/presentation/constants/workout/set-pips"
import { SESSION_SETS_PIPS_COUNT } from "@/presentation/constants/workout-volume"
import { Pip } from "./pip"
import type { PipState, SetPipsVariant } from "./types"

interface BarProps {
  variant: SetPipsVariant
  done: number
  planned?: number
  gained?: number
}

function getPipState(
  pipIndex: number,
  { done, planned = 0, gained = 0 }: Omit<BarProps, "variant">,
): PipState {
  if (pipIndex < done - gained) {
    return "done"
  }
  if (pipIndex < done) {
    return "gained"
  }
  if (pipIndex < planned) {
    return "planned"
  }
  return "empty"
}

export function Bar({ variant, done, planned, gained }: BarProps) {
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
      {PIP_POSITIONS.slice(0, pipsCount).map(pipIndex => {
        return (
          <Fragment key={pipIndex}>
            <Pip
              state={getPipState(pipIndex, {
                done,
                planned: isGoal ? planned : 0,
                gained,
              })}
              isGoalMet={isGoalMet}
            />

            {isGoal && pipIndex === WEEKLY_SETS_RANGE.min - 1 && (
              <View
                style={{
                  width: GOAL_MARKER_WIDTH,
                  height: GOAL_MARKER_HEIGHT,
                  backgroundColor: colors.workout.pips.goalMarker,
                }}
              />
            )}
          </Fragment>
        )
      })}
    </View>
  )
}
