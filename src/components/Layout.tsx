import { LinearGradient } from "expo-linear-gradient"
import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react-native"
import type { ReactNode } from "react"
import {
  Pressable,
  RefreshControl,
  ScrollView,
  type ScrollViewProps,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useTheme } from "@/contexts/theme"
import { IconButton } from "./Button"
import { useDockMetrics } from "./Dock"
import { DockFade } from "./DockFade"
import { HeaderFade } from "./HeaderFade"
import { Text } from "./Text"

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  actions?: ReactNode
}) {
  const { colors, spacing } = useTheme()
  const h = colors.header
  return (
    <View style={{ gap: spacing[3.5] }}>
      <View>
        {eyebrow ? (
          <Text variant="eyebrow" color={h.eyebrow}>
            {eyebrow}
          </Text>
        ) : null}
        <Text
          variant="pageTitle"
          color={h.title}
          accessibilityRole="header"
          style={{ marginTop: eyebrow ? spacing[1] : 0 }}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text variant="body" color={h.subtitle} style={{ marginTop: spacing[1.5] }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {actions ? <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2.5] }}>{actions}</View> : null}
    </View>
  )
}

export function Screen({
  children,
  withDock = true,
  header,
  footer,
  contentStyle,
  refreshing,
  onRefresh,
  extraBottom = 0,
  ...rest
}: ScrollViewProps & {
  children: ReactNode
  withDock?: boolean
  header?: ReactNode
  footer?: ReactNode
  contentStyle?: StyleProp<ViewStyle>
  refreshing?: boolean
  onRefresh?: () => void
  extraBottom?: number
}) {
  const { colors, sizes, spacing } = useTheme()
  const insets = useSafeAreaInsets()
  const dockMetrics = useDockMetrics()
  const bottom =
    extraBottom +
    (withDock
      ? dockMetrics.bottom + dockMetrics.height + sizes.screen.contentGapAboveDock
      : footer
        ? sizes.screen.contentBottomWithFooter + insets.bottom
        : spacing[6] + insets.bottom)
  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <ScrollView
        stickyHeaderIndices={header ? [0] : undefined}
        contentContainerStyle={{ paddingTop: header ? 0 : insets.top, paddingBottom: bottom }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={!!refreshing}
              onRefresh={onRefresh}
              tintColor={colors.status.activityIndicator}
              colors={[colors.status.activityIndicator]}
              progressViewOffset={insets.top}
            />
          ) : undefined
        }
        {...rest}
      >
        {header && (
          <View style={{ paddingTop: insets.top, backgroundColor: colors.surface.background }}>
            <LinearGradient
              pointerEvents="none"
              colors={[colors.topbar.glow, colors.topbar.glowEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            {header}
            <HeaderFade />
          </View>
        )}

        <View
          style={[
            { paddingHorizontal: sizes.screen.paddingX, paddingTop: spacing[2], gap: sizes.screen.sectionGap },
            contentStyle,
          ]}
        >
          {children}
        </View>
      </ScrollView>
      {withDock ? <DockFade extraHeight={extraBottom} /> : null}
      {footer}
    </View>
  )
}

export function BackHeader({ title, onBack, right }: { title: string; onBack: () => void; right?: ReactNode }) {
  const { colors, spacing } = useTheme()
  const insets = useSafeAreaInsets()
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[2],
        paddingHorizontal: spacing[3],
        paddingTop: insets.top + spacing[1.5],
        paddingBottom: spacing[1.5],
        backgroundColor: colors.surface.glass,
        borderBottomWidth: 1,
        borderBottomColor: colors.surface.border,
      }}
    >
      <IconButton
        icon={ChevronLeft}
        onPress={onBack}
        accessibilityLabel="Voltar"
        iconColor={colors.header.backButton.icon}
      />
      <Text variant="panelTitle" style={{ flex: 1 }} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>
      {right}
    </View>
  )
}

export function StickyFooter({ children, aboveDock }: { children: ReactNode; aboveDock?: boolean }) {
  const { colors, spacing, sizes, zIndex } = useTheme()
  const insets = useSafeAreaInsets()
  const dockMetrics = useDockMetrics()
  return (
    <View
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: aboveDock ? dockMetrics.height + dockMetrics.bottom : 0,
        zIndex: zIndex.footer,
        paddingHorizontal: sizes.screen.paddingX,
        paddingTop: spacing[3],
        paddingBottom: aboveDock ? spacing[3] : Math.max(insets.bottom, spacing[4]),
        backgroundColor: aboveDock ? undefined : colors.surface.glass,
        borderTopWidth: aboveDock ? 0 : 1,
        borderTopColor: colors.surface.border,
        flexDirection: "row",
        gap: spacing[2.5],
      }}
    >
      {children}
    </View>
  )
}

export function KeyValueRow({ label, value, first }: { label: string; value: string; first?: boolean }) {
  const { colors, spacing } = useTheme()

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        gap: spacing[3],
        paddingVertical: 11,
        borderTopWidth: first ? 0 : 1,
        borderTopColor: colors.surface.divider,
      }}
    >
      <Text tone="muted">{label}</Text>
      <Text variant="bodyStrong" style={{ flexShrink: 1, textAlign: "right" }}>
        {value}
      </Text>
    </View>
  )
}

interface ListRowProps {
  label: string
  value?: string
  icon?: LucideIcon
  tone?: "default" | "danger"
  isFirst?: boolean
  isLoading?: boolean
  onPress: () => void
}

export const ListRow = ({
  label,
  value,
  icon: Icon,
  tone = "default",
  isFirst = false,
  isLoading = false,
  onPress,
}: ListRowProps) => {
  const { colors, spacing, sizes } = useTheme()

  const labelColor = tone === "danger" ? colors.text.danger : colors.text.primary
  const iconColor = tone === "danger" ? colors.text.danger : colors.text.muted

  return (
    <Pressable
      onPress={onPress}
      disabled={isLoading}
      accessibilityRole="button"
      accessibilityLabel={value ? `${label}, ${value}` : label}
      accessibilityState={{ busy: isLoading }}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[3],
        minHeight: sizes.minTouch,
        paddingVertical: spacing[1.5],
        borderTopWidth: isFirst ? 0 : 1,
        borderTopColor: colors.surface.divider,
        opacity: pressed || isLoading ? 0.6 : 1,
      })}
    >
      {Icon ? <Icon size={sizes.icon.md} color={iconColor} /> : null}
      <Text variant="body" color={labelColor} style={{ flex: 1 }}>
        {label}
      </Text>
      {value ? (
        <Text variant="sm" tone="muted" numberOfLines={1} style={{ flexShrink: 1 }}>
          {value}
        </Text>
      ) : null}
      {tone === "danger" ? null : <ChevronRight size={sizes.icon.sm} color={colors.text.muted} />}
    </Pressable>
  )
}
