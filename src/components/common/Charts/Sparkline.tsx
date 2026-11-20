import { curveMonotoneX, line } from "d3-shape"
import Svg, { Circle, Path } from "react-native-svg"

const PADDING = 3
const STROKE_WIDTH = 2
const END_DOT_RADIUS = 2.5

const buildSparklinePath = line().curve(curveMonotoneX)

type Props = {
  data: number[]
  color: string
  width: number
  height: number
}

export const Sparkline = ({ data, color, width, height }: Props) => {
  const lowestValue = Math.min(...data)
  const valueRange = Math.max(...data) - lowestValue || 1
  const stepX = (width - PADDING * 2) / Math.max(data.length - 1, 1)
  const drawableHeight = height - PADDING * 2

  const points = data.map((value, index): [number, number] => [
    PADDING + stepX * index,
    PADDING + drawableHeight * (1 - (value - lowestValue) / valueRange),
  ])

  const lastPoint = points.at(-1)

  return (
    <Svg
      width={width}
      height={height}
      accessible
      accessibilityLabel={`Tendência com ${data.length} registros`}
    >
      <Path
        d={buildSparklinePath(points) ?? ""}
        fill="none"
        stroke={color}
        strokeWidth={STROKE_WIDTH}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {lastPoint ? (
        <Circle
          cx={lastPoint[0]}
          cy={lastPoint[1]}
          r={END_DOT_RADIUS}
          fill={color}
        />
      ) : null}
    </Svg>
  )
}
