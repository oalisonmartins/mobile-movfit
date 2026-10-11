import { LinearGradient } from "expo-linear-gradient"
import { CircleCheck, Info, RefreshCw, TriangleAlert } from "lucide-react-native"
import { type ReactNode, useEffect, useRef } from "react"
import { Animated, type DimensionValue, Easing, type StyleProp, View, type ViewStyle } from "react-native"
import { useTheme } from "@/theme/ThemeProvider"
import type { ToneName } from "@/theme/theme"
import { Button } from "./Button"
import { type IconComponent, Text } from "./Text"

export type Tone = ToneName

/* Chip — pílula de categoria / músculo / preferência */
export function Chip({
  label,
  tone = "brand",
  icon: Icon,
  outline,
  night,
}: {
  label: string
  tone?: Tone
  icon?: IconComponent
  outline?: boolean
  night?: boolean
}) {
  const { colors, radii, spacing, fonts, sizes } = useTheme()
  const t = colors.chip[tone]
  const fg = night ? colors.chip.night.text : outline ? colors.chip.outline.text : t.ink
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: spacing[1],
        paddingHorizontal: spacing[2.5],
        paddingVertical: 5,
        borderRadius: radii.full,
        backgroundColor: outline || night ? colors.chip.outline.background : t.soft,
        borderWidth: outline || night ? 1 : 0,
        borderColor: night ? colors.chip.night.border : colors.chip.outline.border,
      }}
    >
      {Icon ? <Icon size={sizes.icon.xs} color={fg} /> : null}
      <Text variant="captionStrong" color={fg} style={{ fontFamily: fonts.bold }}>
        {label}
      </Text>
    </View>
  )
}

/* Badge — rótulo retangular pequeno (delta, "Plano atual") */
export function Badge({ label, tone = "neutral", icon: Icon }: { label: string; tone?: Tone; icon?: IconComponent }) {
  const { colors, radii, fonts } = useTheme()
  const t = colors.badge[tone]
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 3,
        paddingHorizontal: 7,
        paddingVertical: 3,
        borderRadius: radii.xs,
        backgroundColor: t.soft,
        alignSelf: "flex-start",
      }}
    >
      {Icon ? <Icon size={11} color={t.ink} strokeWidth={2.4} /> : null}
      <Text variant="micro" color={t.ink} style={{ fontFamily: fonts.extrabold }}>
        {label}
      </Text>
    </View>
  )
}

/* InfoNote — tons info / warning / success */
export function InfoNote({
  tone = "info",
  children,
  icon,
}: {
  tone?: "info" | "warning" | "success"
  children: ReactNode
  icon?: IconComponent
}) {
  const { colors, spacing, radii, sizes } = useTheme()
  const t = colors.infoNote[tone]
  const Icon = icon ?? (tone === "warning" ? TriangleAlert : tone === "success" ? CircleCheck : Info)
  return (
    <View
      style={{
        flexDirection: "row",
        gap: spacing[2.5],
        padding: spacing[3.5],
        borderRadius: radii.lg,
        backgroundColor: t.background,
      }}
    >
      <Icon size={sizes.icon.sm} color={t.icon} />
      <Text variant="sm" color={t.text} style={{ flex: 1 }}>
        {children}
      </Text>
    </View>
  )
}

/* EmptyState — hero (ícone grande + CTA) ou inline (tracejado) */
export function EmptyState({
  variant = "hero",
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  tone = "brand",
}: {
  variant?: "hero" | "inline"
  icon: IconComponent
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  tone?: Tone
}) {
  const { colors, shadows, radii, spacing, sizes } = useTheme()
  const e = colors.emptyState
  if (variant === "inline") {
    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: spacing[2.5],
          padding: spacing[3.5],
          borderRadius: radii.lg,
          borderWidth: 1,
          borderStyle: "dashed",
          borderColor: e.inline.border,
        }}
      >
        <Icon size={sizes.icon.md} color={e.inline.icon} />
        <Text variant="sm" color={e.inline.text} style={{ flex: 1 }}>
          {title}
        </Text>
      </View>
    )
  }
  const t = e.iconBox[tone]
  return (
    <View
      style={[
        {
          backgroundColor: e.background,
          borderRadius: radii["2xl"],
          borderWidth: 1,
          borderColor: e.border,
          paddingVertical: spacing[8],
          paddingHorizontal: spacing[5.5],
          alignItems: "center",
          gap: spacing[3],
        },
        shadows.card,
      ]}
    >
      <View
        style={{
          width: sizes.emptyIcon.box,
          height: sizes.emptyIcon.box,
          borderRadius: sizes.emptyIcon.radius,
          backgroundColor: t.soft,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={sizes.emptyIcon.icon} color={t.dot} />
      </View>
      <Text variant="sectionTitle" color={e.title} style={{ textAlign: "center", marginTop: spacing[1] }}>
        {title}
      </Text>
      {description ? (
        <Text color={e.description} style={{ textAlign: "center" }}>
          {description}
        </Text>
      ) : null}
      {actionLabel ? (
        <Button label={actionLabel} onPress={onAction} fullWidth style={{ marginTop: spacing[1.5] }} />
      ) : null}
    </View>
  )
}

/* ErrorState — falha ao carregar, com "Tentar novamente" */
export function ErrorState({
  message = "Não foi possível carregar os dados.",
  onRetry,
}: {
  message?: string
  onRetry?: () => void
}) {
  const { colors, shadows, radii, spacing, sizes } = useTheme()
  const e = colors.status.error
  return (
    <View
      style={[
        {
          backgroundColor: colors.surface.card,
          borderRadius: radii["2xl"],
          borderWidth: 1,
          borderColor: colors.surface.border,
          padding: spacing[6],
          alignItems: "center",
          gap: spacing[3],
        },
        shadows.card,
      ]}
    >
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: radii.xl,
          backgroundColor: e.iconBackground,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <TriangleAlert size={sizes.icon.xl} color={e.icon} />
      </View>
      <Text variant="panelTitle" style={{ textAlign: "center" }}>
        Algo deu errado
      </Text>
      <Text tone="muted" style={{ textAlign: "center" }}>
        {message}
      </Text>
      {onRetry ? <Button label="Tentar novamente" icon={RefreshCw} variant="outline" onPress={onRetry} /> : null}
    </View>
  )
}

/* Skeleton — shimmer (estático com reduce motion) */
export function Skeleton({
  width = "100%",
  height,
  radius,
  style,
}: {
  width?: DimensionValue
  height?: number
  radius?: number
  style?: StyleProp<ViewStyle>
}) {
  const { colors, reduceMotion, motion, radii, sizes } = useTheme()
  const x = useRef(new Animated.Value(0)).current
  useEffect(() => {
    if (reduceMotion) return
    const loop = Animated.loop(
      Animated.timing(x, {
        toValue: 1,
        duration: motion.shimmer,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    )
    loop.start()
    return () => loop.stop()
  }, [reduceMotion, x, motion.shimmer])
  const translateX = x.interpolate({ inputRange: [0, 1], outputRange: [-300, 300] })
  const s = colors.skeleton
  return (
    <View
      accessibilityLabel="Carregando"
      style={[
        {
          width,
          height: height ?? sizes.skeleton.line,
          borderRadius: radius ?? radii.sm,
          backgroundColor: s.base,
          overflow: "hidden",
        },
        style,
      ]}
    >
      {!reduceMotion && (
        <Animated.View style={{ position: "absolute", top: 0, bottom: 0, left: 0, transform: [{ translateX }] }}>
          <LinearGradient
            colors={[s.base, s.highlight, s.base]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{ flex: 1, width: 300 }}
          />
        </Animated.View>
      )}
    </View>
  )
}

/** Skeleton genérico de tela: título + cards */
export function ScreenSkeleton({ cards = 3 }: { cards?: number }) {
  const { sizes, spacing, radii } = useTheme()
  return (
    <View style={{ gap: sizes.screen.sectionGap }}>
      <View style={{ gap: spacing[2] }}>
        <Skeleton width="40%" />
        <Skeleton width="70%" height={sizes.skeleton.title} />
        <Skeleton width="90%" />
      </View>
      {Array.from({ length: cards }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lista estática
        <Skeleton key={i} height={sizes.skeleton.card} radius={radii["2xl"]} />
      ))}
    </View>
  )
}

/* Placeholder listrado para imagens (ex.: demonstração do exercício) */
export function ImagePlaceholder({ label, height = 170 }: { label: string; height?: number }) {
  const { colors, radii, fonts, spacing } = useTheme()
  const p = colors.workout.run.imagePlaceholder
  return (
    <View
      style={{
        height,
        borderRadius: radii["2xl"],
        borderWidth: 1,
        borderColor: colors.surface.border,
        backgroundColor: p.stripeA,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        variant="caption"
        color={p.label}
        style={{
          backgroundColor: p.labelBackground,
          paddingHorizontal: spacing[2],
          paddingVertical: spacing[1],
          borderRadius: radii.xs,
          fontFamily: fonts.mono,
        }}
      >
        {label}
      </Text>
    </View>
  )
}
