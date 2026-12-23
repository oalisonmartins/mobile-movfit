import { useState } from "react"
import { type LayoutChangeEvent, Pressable, View } from "react-native"
import Animated, { useAnimatedProps } from "react-native-reanimated"
import Svg, { Path, Polygon, Text as SvgText, TSpan } from "react-native-svg"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { WEEKLY_SETS_RANGE } from "@/application/adapters/workout"
import { Text } from "@/shared/components/text"
import {
  ACTIVE_VERTEX_RADIUS,
  ACTIVE_VERTEX_RING_WIDTH,
  CENTER,
  GRID_LEVELS,
  HIT_SLOP,
  LABEL_BASELINE_OFFSET,
  LABEL_FONT_SIZE,
  LABEL_RADIUS,
  MIN_RADIUS_RATIO,
  RADIUS,
  TOOLTIP_BAND_HEIGHT,
  VERTEX_RADIUS,
  VERTEX_RING_WIDTH,
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from "@/shared/constants/charts/muscle-radar"
import type { RadarAxis } from "@/shared/contracts/workout"
import { getRadarPoint } from "@/shared/helpers/charts/get-radar-point"
import { useChartReveal } from "@/shared/hooks/charts/use-chart-reveal"
import { radii, colors as themeColors } from "@/shared/theme"
import { MuscleRadarPalette } from "@/shared/types/muscle-radar"
import type { Point } from "./types"
import { Vertex } from "./vertex"

const AnimatedPath = Animated.createAnimatedComponent(Path)

interface MuscleRadarProps {
  axes: RadarAxis[]
  size?: number
  hasValues?: boolean
  palette?: MuscleRadarPalette
  isInteractive?: boolean
  weekAxes?: RadarAxis[]
}

function toPoints(points: Point[]) {
  return points
    .map(point => {
      return `${point.x},${point.y}`
    })
    .join(" ")
}

function getLabelAnchor(point: Point) {
  if (Math.abs(point.x - CENTER.x) < 1) {
    return "middle"
  }
  return point.x > CENTER.x ? "start" : "end"
}

export function MuscleRadar({
  axes,
  size = VIEW_WIDTH,
  hasValues = true,
  palette = "theme",
  isInteractive = true,
  weekAxes,
}: MuscleRadarProps) {
  const {
    theme: { colors, fonts, spacing },
  } = useUnistyles()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [tooltipSize, setTooltipSize] = useState({ width: 0, height: 0 })

  const radar =
    palette === "theme"
      ? colors.chart.radar
      : palette === "sticker"
        ? themeColors.dark.chart.radarSticker
        : themeColors[palette].chart.radar
  const tooltipColors = colors.chart.tooltip

  const scale = size / VIEW_WIDTH
  const height = VIEW_HEIGHT * scale
  const count = axes.length
  const weekValueByGroup = new Map(
    (weekAxes ?? []).map(axis => {
      return [axis.groupId, axis.value]
    }),
  )
  const hasWeekComparison = weekAxes !== undefined
  const maxValue = Math.max(
    1,
    ...axes.map(axis => {
      return axis.value
    }),
    ...weekValueByGroup.values(),
  )
  const signature = [...axes, ...(weekAxes ?? [])]
    .map(axis => {
      return `${axis.groupId}:${axis.value}`
    })
    .join("|")
  const progress = useChartReveal(signature)

  function getPoint(index: number, radius: number) {
    return getRadarPoint({ index, count, radius, center: CENTER })
  }

  const vertices = axes.map((axis, index) => {
    return getPoint(
      index,
      RADIUS * Math.max(axis.value / maxValue, MIN_RADIUS_RATIO),
    )
  })
  const labels = axes.map((_, index) => {
    return getPoint(index, LABEL_RADIUS)
  })
  const weekVertices = axes.map((axis, index) => {
    return getPoint(
      index,
      RADIUS *
        Math.max(
          (weekValueByGroup.get(axis.groupId) ?? 0) / maxValue,
          MIN_RADIUS_RATIO,
        ),
    )
  })
  function hasReachedWeeklyGoal(axis: RadarAxis) {
    return (weekValueByGroup.get(axis.groupId) ?? 0) >= WEEKLY_SETS_RANGE.min
  }

  const areaProps = useAnimatedProps(() => {
    const ratio = progress.get()
    const path = vertices
      .map(vertex => {
        const x = CENTER.x + (vertex.x - CENTER.x) * ratio
        const y = CENTER.y + (vertex.y - CENTER.y) * ratio

        return `${x},${y}`
      })
      .join("L")

    return {
      d: vertices.length === 0 ? "" : `M${path}Z`,
    }
  })

  const accessibilityLabel = `Distribuição muscular: ${axes
    .map(axis => {
      return `${axis.label.toLowerCase()} ${axis.value}${hasWeekComparison && hasReachedWeeklyGoal(axis) ? ", meta da semana batida" : ""}`
    })
    .join("; ")} séries`

  function toggleAxis(index: number) {
    setActiveIndex(current => {
      return current === index ? null : index
    })
  }

  function measureTooltip(event: LayoutChangeEvent) {
    const { width, height: tooltipHeight } = event.nativeEvent.layout
    setTooltipSize({ width, height: tooltipHeight })
  }

  const activeAxis = activeIndex === null ? null : axes[activeIndex]
  const activeLabel = activeIndex === null ? null : labels[activeIndex]
  const tooltipLeft = activeLabel
    ? Math.min(
        Math.max(activeLabel.x * scale - tooltipSize.width / 2, 0),
        Math.max(size - tooltipSize.width, 0),
      )
    : 0
  return (
    <View style={{ width: size }}>
      {isInteractive && (
        <View style={[styles.band, { height: TOOLTIP_BAND_HEIGHT }]}>
          {activeAxis ? (
            <View
              pointerEvents="none"
              onLayout={measureTooltip}
              accessibilityLiveRegion="polite"
              style={[
                styles.tooltip,
                {
                  left: tooltipLeft,
                  opacity: tooltipSize.width > 0 ? 1 : 0,
                  paddingVertical: spacing[1],
                  paddingHorizontal: spacing[3],
                },
              ]}
            >
              <Text variant="captionStrong" color={tooltipColors.title}>
                {activeAxis.label} · {activeAxis.value}{" "}
                {activeAxis.value === 1 ? "série" : "séries"}
              </Text>

              {activeAxis.exercises.length > 0 && (
                <Text
                  variant="micro"
                  color={tooltipColors.text}
                  numberOfLines={1}
                >
                  {activeAxis.exercises
                    .map(exercise => {
                      return `${exercise.name} ${exercise.sets}`
                    })
                    .join(" · ")}
                </Text>
              )}
            </View>
          ) : (
            <Text variant="caption" tone="muted" style={styles.hint}>
              Toque num grupo para ver os exercícios
            </Text>
          )}
        </View>
      )}

      <View style={{ width: size, height }}>
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel={accessibilityLabel}
          style={StyleSheet.absoluteFill}
        >
          <Svg
            width={size}
            height={height}
            viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          >
            {GRID_LEVELS.map(level => {
              return (
                <Polygon
                  key={level}
                  points={toPoints(
                    axes.map((_, index) => {
                      return getPoint(index, RADIUS * level)
                    }),
                  )}
                  fill="none"
                  stroke={level === 1 ? radar.outerRing : radar.grid}
                  strokeWidth={1}
                />
              )
            })}

            {hasWeekComparison && (
              <Polygon
                points={toPoints(weekVertices)}
                fill={radar.area}
                fillOpacity={radar.fillOpacity}
                stroke="none"
              />
            )}

            <AnimatedPath
              fill={hasWeekComparison ? "none" : radar.area}
              fillOpacity={radar.fillOpacity}
              stroke={radar.area}
              strokeWidth={2}
              strokeLinejoin="round"
              animatedProps={areaProps}
            />

            {axes.map((axis, index) => {
              if (axis.value === 0) {
                return null
              }

              const isActive = index === activeIndex

              return (
                <Vertex
                  key={axis.groupId}
                  target={vertices[index]}
                  progress={progress}
                  radius={isActive ? ACTIVE_VERTEX_RADIUS : VERTEX_RADIUS}
                  fill={isActive ? radar.activeVertex : radar.area}
                  stroke={isActive ? radar.activeVertexRing : radar.vertexRing}
                  strokeWidth={
                    isActive ? ACTIVE_VERTEX_RING_WIDTH : VERTEX_RING_WIDTH
                  }
                />
              )
            })}

            {axes.map((axis, index) => {
              const label = labels[index]
              const isZero = axis.value === 0
              const isGoalReached =
                hasWeekComparison && hasReachedWeeklyGoal(axis)
              const labelColor = isGoalReached
                ? radar.goalReachedLabel
                : isZero
                  ? radar.zeroLabel
                  : radar.label

              return (
                <SvgText
                  key={axis.groupId}
                  x={label.x}
                  y={label.y + LABEL_BASELINE_OFFSET}
                  textAnchor={getLabelAnchor(label)}
                  fontSize={LABEL_FONT_SIZE}
                  fontFamily={isZero ? fonts.semibold : fonts.bold}
                  fill={labelColor}
                >
                  {axis.label}

                  {hasValues && (
                    <TSpan
                      fill={
                        isGoalReached
                          ? radar.goalReachedLabel
                          : isZero
                            ? radar.zeroLabel
                            : radar.value
                      }
                    >
                      {` ${axis.value}${isGoalReached ? " ✓" : ""}`}
                    </TSpan>
                  )}
                </SvgText>
              )
            })}
          </Svg>
        </View>

        {isInteractive &&
          axes.map((axis, index) => {
            const vertex = vertices[index]
            const label = labels[index]
            const left = Math.min(vertex.x, label.x) * scale - HIT_SLOP
            const top = Math.min(vertex.y, label.y) * scale - HIT_SLOP
            const exercises = axis.exercises
              .map(exercise => {
                return `${exercise.name} ${exercise.sets}`
              })
              .join(", ")

            return (
              <Pressable
                key={axis.groupId}
                onPress={() => {
                  toggleAxis(index)
                }}
                accessibilityRole="button"
                accessibilityState={{ expanded: index === activeIndex }}
                accessibilityLabel={`${axis.label}: ${axis.value} ${axis.value === 1 ? "série" : "séries"}${exercises ? `. ${exercises}` : ""}`}
                style={{
                  position: "absolute",
                  left,
                  top,
                  width: Math.abs(vertex.x - label.x) * scale + HIT_SLOP * 2,
                  height: Math.abs(vertex.y - label.y) * scale + HIT_SLOP * 2,
                }}
              />
            )
          })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    band: {
      justifyContent: "center",
    },
    hint: {
      textAlign: "center",
    },
    tooltip: {
      position: "absolute",
      maxWidth: 300,
      borderWidth: 1,
      backgroundColor: theme.colors.chart.tooltip.background,
      borderColor: theme.colors.chart.tooltip.border,
      borderRadius: radii.xl,
    },
  }
})
