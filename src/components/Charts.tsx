import { useState } from "react"
import { type GestureResponderEvent, View } from "react-native"
import Svg, { Circle, Defs, Line, LinearGradient, Path, Rect, Stop, Text as SvgText } from "react-native-svg"

import { useTheme } from "@/theme/ThemeProvider"
import { scalePoints, smoothPath } from "./Progress"
import { Text } from "./Text"

export interface ChartPoint {
  label: string
  value: number
}

const PAD = { top: 12, bottom: 24, x: 8 }

/** Largura medida via onLayout */
function useWidth() {
  const [width, setWidth] = useState(0)
  return {
    width,
    onLayout: (e: { nativeEvent: { layout: { width: number } } }) => setWidth(e.nativeEvent.layout.width),
  }
}

/** Índice mais próximo do toque */
const nearestIndex = (x: number, width: number, count: number) => {
  if (count <= 1) return 0
  const step = (width - PAD.x * 2) / (count - 1)
  return Math.max(0, Math.min(count - 1, Math.round((x - PAD.x) / step)))
}

function Tooltip({
  title,
  lines,
  x,
  width,
}: {
  title: string
  lines: { color?: string; text: string }[]
  x: number
  width: number
}) {
  const { colors, radii, spacing } = useTheme()
  const t = colors.chart.tooltip
  const w = 132
  const left = Math.max(0, Math.min(width - w, x - w / 2))
  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0,
        left,
        width: w,
        backgroundColor: t.background,
        borderRadius: radii.md,
        paddingHorizontal: spacing[2.5],
        paddingVertical: spacing[1.5],
      }}
    >
      <Text variant="captionStrong" color={t.title}>
        {title}
      </Text>
      {lines.map(l => (
        <View key={l.text} style={{ flexDirection: "row", alignItems: "center", gap: spacing[1] }}>
          {l.color ? <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: l.color }} /> : null}
          <Text variant="caption" color={t.text}>
            {l.text}
          </Text>
        </View>
      ))}
    </View>
  )
}

/** Handlers de toque para mostrar tooltip */
function useTouch(width: number, count: number) {
  const [active, setActive] = useState<number | null>(null)
  const handle = (e: GestureResponderEvent) => setActive(nearestIndex(e.nativeEvent.locationX, width, count))
  return {
    active,
    touchProps: {
      onStartShouldSetResponder: () => true,
      onMoveShouldSetResponder: () => true,
      onResponderGrant: handle,
      onResponderMove: handle,
      onResponderRelease: () => setTimeout(() => setActive(null), 1500),
      onResponderTerminationRequest: () => true,
    },
  }
}

/* AreaChart — evolução do peso */
export function AreaChart({
  data,
  height = 180,
  formatValue,
}: {
  data: ChartPoint[]
  height?: number
  formatValue: (v: number) => string
}) {
  const { colors } = useTheme()
  const c = colors.chart
  const { width, onLayout } = useWidth()
  const { active, touchProps } = useTouch(width, data.length)
  const values = data.map(d => d.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const padRange = (max - min || 1) * 0.2
  const chartH = height - PAD.bottom
  const pts =
    width > 0
      ? scalePoints(values, width, chartH, PAD.x, min - padRange, max + padRange).map(
          ([x, y]) => [x, y + PAD.top / 2] as [number, number],
        )
      : []
  const line = smoothPath(pts)
  const area = pts.length ? `${line} L${pts[pts.length - 1][0]},${chartH} L${pts[0][0]},${chartH} Z` : ""
  const labelEvery = Math.max(1, Math.ceil(data.length / 5))

  return (
    <View
      onLayout={onLayout}
      style={{ height }}
      accessible
      accessibilityLabel={`Gráfico de peso com ${data.length} registros`}
      {...touchProps}
    >
      {width > 0 ? (
        <Svg width={width} height={height}>
          <Defs>
            <LinearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={c.area.fillFrom} stopOpacity={c.area.fillFromOpacity} />
              <Stop offset="1" stopColor={c.area.fillFrom} stopOpacity={c.area.fillToOpacity} />
            </LinearGradient>
          </Defs>
          {[0.25, 0.5, 0.75].map(f => (
            <Line key={f} x1={0} x2={width} y1={chartH * f} y2={chartH * f} stroke={c.grid} strokeDasharray="4 4" />
          ))}
          <Path d={area} fill="url(#area)" />
          <Path d={line} stroke={c.area.stroke} strokeWidth={2.5} fill="none" strokeLinecap="round" />
          {pts.map(([x], i) =>
            i % labelEvery === 0 || i === pts.length - 1 ? (
              <SvgText
                key={data[i].label + String(i)}
                x={x}
                y={height - 6}
                fontSize={10}
                fill={c.axis}
                textAnchor="middle"
              >
                {data[i].label}
              </SvgText>
            ) : null,
          )}
          {active !== null && pts[active] ? (
            <>
              <Line x1={pts[active][0]} x2={pts[active][0]} y1={0} y2={chartH} stroke={c.zeroLine} />
              <Circle
                cx={pts[active][0]}
                cy={pts[active][1]}
                r={5}
                fill={c.point.fill}
                stroke={c.point.stroke}
                strokeWidth={2.5}
              />
            </>
          ) : null}
        </Svg>
      ) : null}
      {active !== null && pts[active] ? (
        <Tooltip
          title={data[active].label}
          lines={[{ text: formatValue(data[active].value) }]}
          x={pts[active][0]}
          width={width}
        />
      ) : null}
    </View>
  )
}

/* BarChart — últimos 7 dias com linha de meta */
export function BarChart({
  data,
  goal,
  height = 170,
  formatValue,
}: {
  data: ChartPoint[]
  goal?: number
  height?: number
  formatValue: (v: number) => string
}) {
  const { colors, radii } = useTheme()
  const c = colors.chart
  const { width, onLayout } = useWidth()
  const { active, touchProps } = useTouch(width, data.length)
  const chartH = height - PAD.bottom
  const max = Math.max(goal ?? 0, ...data.map(d => d.value), 1) * 1.1
  const slot = data.length ? (width - PAD.x * 2) / data.length : 0
  const barW = Math.min(28, slot * 0.6)
  const y = (v: number) => PAD.top + (chartH - PAD.top) * (1 - v / max)

  return (
    <View
      onLayout={onLayout}
      style={{ height }}
      accessible
      accessibilityLabel={`Gráfico de barras com ${data.length} dias`}
      {...touchProps}
    >
      {width > 0 ? (
        <Svg width={width} height={height}>
          {data.map((d, i) => {
            const cx = PAD.x + slot * i + slot / 2
            const reached = goal ? d.value >= goal : false
            const fill = active === i ? c.bar.selected : reached ? c.bar.goalReached : c.bar.default
            const top = y(d.value)
            return (
              <Rect
                key={d.label + String(i)}
                x={cx - barW / 2}
                y={top}
                width={barW}
                height={Math.max(0, chartH - top)}
                rx={Math.min(radii.sm, barW / 2)}
                fill={fill}
              />
            )
          })}
          {goal ? (
            <>
              <Line
                x1={0}
                x2={width}
                y1={y(goal)}
                y2={y(goal)}
                stroke={c.bar.goalLine}
                strokeWidth={1.5}
                strokeDasharray="5 4"
              />
              <SvgText x={width - 2} y={y(goal) - 4} fontSize={10} fill={c.bar.goalLabel} textAnchor="end">
                Meta
              </SvgText>
            </>
          ) : null}
          {data.map((d, i) => (
            <SvgText
              key={`l-${d.label}-${String(i)}`}
              x={PAD.x + slot * i + slot / 2}
              y={height - 6}
              fontSize={10}
              fill={c.axis}
              textAnchor="middle"
            >
              {d.label}
            </SvgText>
          ))}
        </Svg>
      ) : null}
      {active !== null && data[active] ? (
        <Tooltip
          title={data[active].label}
          lines={[{ text: formatValue(data[active].value) }]}
          x={PAD.x + slot * active + slot / 2}
          width={width}
        />
      ) : null}
    </View>
  )
}

/* LineChart multi-série — medidas corporais */
export interface LineSeries {
  key: string
  label: string
  color: string
  values: (number | null)[]
}

export function LineChart({
  labels,
  series,
  height = 200,
  formatValue,
}: {
  labels: string[]
  series: LineSeries[]
  height?: number
  formatValue: (v: number) => string
}) {
  const { colors, spacing } = useTheme()
  const c = colors.chart
  const { width, onLayout } = useWidth()
  const { active, touchProps } = useTouch(width, labels.length)
  const all = series.flatMap(s => s.values.filter((v): v is number => v !== null))
  const min = Math.min(...all)
  const max = Math.max(...all)
  const pad = (max - min || 1) * 0.15
  const chartH = height - PAD.bottom
  const xAt = (i: number) =>
    PAD.x + (labels.length === 1 ? (width - PAD.x * 2) / 2 : ((width - PAD.x * 2) * i) / (labels.length - 1))
  const yAt = (v: number) => PAD.top + (chartH - PAD.top * 2) * (1 - (v - (min - pad)) / (max - min + pad * 2 || 1))
  const labelEvery = Math.max(1, Math.ceil(labels.length / 5))

  return (
    <View style={{ gap: spacing[2] }}>
      <View
        onLayout={onLayout}
        style={{ height }}
        accessible
        accessibilityLabel={`Gráfico de medidas com ${series.length} séries`}
        {...touchProps}
      >
        {width > 0 && all.length ? (
          <Svg width={width} height={height}>
            {[0.25, 0.5, 0.75].map(f => (
              <Line key={f} x1={0} x2={width} y1={chartH * f} y2={chartH * f} stroke={c.grid} strokeDasharray="4 4" />
            ))}
            {series.map(s => {
              const pts = s.values
                .map((v, i) => (v === null ? null : ([xAt(i), yAt(v)] as [number, number])))
                .filter((p): p is [number, number] => p !== null)
              return (
                <Path
                  key={s.key}
                  d={smoothPath(pts)}
                  stroke={s.color}
                  strokeWidth={2.5}
                  fill="none"
                  strokeLinecap="round"
                />
              )
            })}
            {series.map(s =>
              s.values.map((v, i) =>
                v === null ? null : (
                  <Circle
                    key={`${s.key}-${String(i)}`}
                    cx={xAt(i)}
                    cy={yAt(v)}
                    r={active === i ? 5 : 3}
                    fill={c.point.fill}
                    stroke={s.color}
                    strokeWidth={2}
                  />
                ),
              ),
            )}
            {labels.map((l, i) =>
              i % labelEvery === 0 || i === labels.length - 1 ? (
                <SvgText
                  key={`${l}-${String(i)}`}
                  x={xAt(i)}
                  y={height - 6}
                  fontSize={10}
                  fill={c.axis}
                  textAnchor="middle"
                >
                  {l}
                </SvgText>
              ) : null,
            )}
          </Svg>
        ) : null}
        {active !== null && labels[active] ? (
          <Tooltip
            title={labels[active]}
            lines={series
              .filter(s => s.values[active] !== null)
              .map(s => ({ color: s.color, text: `${s.label}: ${formatValue(s.values[active] as number)}` }))}
            x={xAt(active)}
            width={width}
          />
        ) : null}
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[3] }}>
        {series.map(s => (
          <View key={s.key} style={{ flexDirection: "row", alignItems: "center", gap: spacing[1.5] }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: s.color }} />
            <Text variant="caption" tone="muted">
              {s.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  )
}
