import { View } from "react-native"
import { Defs, RadialGradient, Rect, Stop, Svg } from "react-native-svg"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  FADE_END_OFFSET,
  HORIZONTAL_RADIUS,
  VERTICAL_RADIUS,
} from "@/shared/constants/components/area-glow"
import { useSvgId } from "@/shared/hooks/components/use-svg-id"
import { AreaName } from "@/shared/types/components/area-glow"

interface AreaGlowProps {
  area: AreaName
}

export function AreaGlow({ area }: AreaGlowProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  styles.useVariants({ area })

  const areaGlow = colors.area[area].glow
  const gradientId = useSvgId()

  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.container}
    >
      <Svg width="100%" height="100%">
        <Defs>
          <RadialGradient
            id={gradientId}
            cx={areaGlow.centerX}
            cy="0%"
            fx={areaGlow.centerX}
            fy="0%"
            rx={HORIZONTAL_RADIUS}
            ry={VERTICAL_RADIUS}
          >
            <Stop
              offset={0}
              stopColor={areaGlow.color}
              stopOpacity={areaGlow.opacity}
            />

            <Stop
              offset={FADE_END_OFFSET}
              stopColor={areaGlow.color}
              stopOpacity={0}
            />
          </RadialGradient>
        </Defs>

        <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
      </Svg>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      variants: {
        area: {
          today: {
            height: theme.colors.area.today.glow.height,
          },
          profile: {
            height: theme.colors.area.profile.glow.height,
          },
          hydration: {
            height: theme.colors.area.hydration.glow.height,
          },
          workout: {
            height: theme.colors.area.workout.glow.height,
          },
          progress: {
            height: theme.colors.area.progress.glow.height,
          },
          diet: {
            height: theme.colors.area.diet.glow.height,
          },
        },
      },
    },
  }
})
