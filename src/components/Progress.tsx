import type { ReactNode } from "react"
import { useEffect, useRef } from "react"
import { Animated, View } from "react-native"
import Svg, { Circle, Path } from "react-native-svg"

import { formatNumber } from "@/lib/format"
import { useTheme } from "@/theme/ThemeProvider"
import { Text } from "./Text"

const AnimatedCircle = Animated.createAnimatedComponent(Circle)
const clamp = (n: number) => (Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 0)

/* ProgressTrack — barra simples sobre `track` */
export function ProgressTrack({ value, color, height }: { value: number; color?: string; height?: number }) {
  const { colors, reduceMotion, motion, sizes } = useTheme()
  const h = height ?? sizes.progress.height
  const w = useRef(new Animated.Value(clamp(value))).current
  useEffect(() => {
    Animated.timing(w, {
      toValue: clamp(value),
      duration: reduceMotion ? 0 : motion.progress,
      useNativeDriver: false,
    }).start()
  }, [value, reduceMotion, w, motion.progress])
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamp(value) * 100) }}
      style={{ height: h, borderRadius: h / 2, backgroundColor: colors.progress.track, overflow: "hidden" }}
    >
      <Animated.View
        style={{
          height: "100%",
          borderRadius: h / 2,
          backgroundColor: color ?? colors.progress.fill,
          width: w.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }),
        }}
      />
    </View>
  )
}

/* MacroBar — rótulo + consumido/meta + barra */
export function MacroBar({
  label,
  value,
  goal,
  unit,
  color,
}: {
  label: string
  value: number
  goal: number
  unit: string
  color: string
}) {
  const { fonts, spacing } = useTheme()
  return (
    <View style={{ gap: spacing[1.5] }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text variant="label" tone="secondary">
          {label}
        </Text>
        <Text variant="sm" tone="muted">
          <Text variant="sm" style={{ fontFamily: fonts.extrabold }}>
            {formatNumber(value)}
          </Text>{" "}
          / {formatNumber(goal)} {unit}
        </Text>
      </View>
      <ProgressTrack value={goal > 0 ? value / goal : 0} color={color} />
    </View>
  )
}

/* RingProgress — anel circular com conteúdo central */
export function RingProgress({
  size,
  strokeWidth,
  progress,
  color,
  trackColor,
  children,
}: {
  size?: number
  strokeWidth?: number
  progress: number
  color?: string
  trackColor?: string
  children?: ReactNode
}) {
  const { colors, reduceMotion, motion, sizes } = useTheme()
  const s = size ?? sizes.ring.small
  const sw = strokeWidth ?? sizes.ring.smallStroke
  const r = (s - sw) / 2
  const C = 2 * Math.PI * r
  const p = useRef(new Animated.Value(clamp(progress))).current
  useEffect(() => {
    Animated.timing(p, {
      toValue: clamp(progress),
      duration: reduceMotion ? 0 : motion.ring,
      useNativeDriver: false,
    }).start()
  }, [progress, reduceMotion, p, motion.ring])
  const offset = p.interpolate({ inputRange: [0, 1], outputRange: [C, 0] })
  return (
    <View
      style={{ width: s, height: s }}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamp(progress) * 100) }}
    >
      <Svg width={s} height={s} style={{ transform: [{ rotate: "-90deg" }] }}>
        <Circle
          cx={s / 2}
          cy={s / 2}
          r={r}
          stroke={trackColor ?? colors.progress.ring.track}
          strokeWidth={sw}
          fill="none"
        />
        <AnimatedCircle
          cx={s / 2}
          cy={s / 2}
          r={r}
          stroke={color ?? colors.progress.ring.default}
          strokeWidth={sw}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${C} ${C}`}
          strokeDashoffset={offset}
        />
      </Svg>
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </View>
    </View>
  )
}

/* Helpers de path suave (Catmull-Rom → Bézier) — usados por Sparkline e Charts */
export function scalePoints(
  values: number[],
  w: number,
  h: number,
  pad = 4,
  min?: number,
  max?: number,
): [number, number][] {
  const lo = min ?? Math.min(...values)
  const hi = max ?? Math.max(...values)
  const range = hi - lo || 1
  return values.map((v, i) => [
    pad + (w - pad * 2) * (values.length === 1 ? 0.5 : i / (values.length - 1)),
    pad + (h - pad * 2) * (1 - (v - lo) / range),
  ])
}

export function smoothPath(p: [number, number][]) {
  if (!p.length) return ""
  let d = `M${p[0][0]},${p[0][1]}`
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 2] ?? p[i - 1]
    const b = p[i - 1]
    const c = p[i]
    const e = p[i + 1] ?? c
    d += ` C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6},${c[1] - (e[1] - b[1]) / 6} ${c[0]},${c[1]}`
  }
  return d
}

export function Sparkline({
  data,
  width = 72,
  height = 30,
  color,
  strokeWidth = 2,
}: {
  data: number[]
  width?: number
  height?: number
  color?: string
  strokeWidth?: number
}) {
  const { colors } = useTheme()
  if (data.length < 2) return <View style={{ width, height }} />
  return (
    <Svg width={width} height={height}>
      <Path
        d={smoothPath(scalePoints(data, width, height, 3))}
        stroke={color ?? colors.progress.fill}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
      />
    </Svg>
  )
}
