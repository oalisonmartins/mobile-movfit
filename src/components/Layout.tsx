import { Bell, ChevronLeft, Moon, Sun } from "lucide-react-native"
import type { ReactNode } from "react"
import {
  Pressable,
  RefreshControl,
  ScrollView,
  type ScrollViewProps,
  type StyleProp,
  View,
  type ViewStyle,
} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { useTheme } from "@/theme/ThemeProvider"
import { IconButton } from "./Button"
import { Text } from "./Text"

/* Panel / Card */
export function Panel({
  children,
  style,
  padding,
  tone = "card",
  onPress,
}: {
  children: ReactNode
  style?: StyleProp<ViewStyle>
  padding?: number
  tone?: "card" | "night" | "subtle"
  onPress?: () => void
}) {
  const { colors, shadows, radii, sizes } = useTheme()
  const p = colors.panel
  const bg = tone === "night" ? p.night.background : tone === "subtle" ? colors.surface.subtle : p.background
  const s: StyleProp<ViewStyle> = [
    {
      backgroundColor: bg,
      borderRadius: radii["2xl"],
      padding: padding ?? sizes.panel.padding,
      gap: sizes.panel.gap,
      borderWidth: tone === "night" ? 0 : 1,
      borderColor: p.border,
      overflow: tone === "night" ? "hidden" : "visible",
    },
    tone === "night" ? shadows.glow : tone === "card" ? shadows.card : null,
    style,
  ]
  if (onPress)
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [s, pressed && { opacity: 0.9 }]}>
        {children}
      </Pressable>
    )
  return <View style={s}>{children}</View>
}

export function PanelTitle({
  title,
  description,
  action,
  night,
}: {
  title: string
  description?: string
  action?: ReactNode
  night?: boolean
}) {
  const { colors, spacing } = useTheme()
  const p = colors.panel
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-start", gap: spacing[3] }}>
      <View style={{ flex: 1 }}>
        <Text variant="panelTitle" color={night ? p.night.title : p.title} accessibilityRole="header">
          {title}
        </Text>
        {description ? (
          <Text variant="sm" color={night ? p.night.text : p.description} style={{ marginTop: 2 }}>
            {description}
          </Text>
        ) : null}
      </View>
      {action}
    </View>
  )
}

/* PageHeader — no mobile as ações ficam abaixo do título, em linha */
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

/* Screen — ScrollView com safe area, padding de tela e espaço para a dock */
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
  /** Espaço extra no fim (ex.: botão fixo acima da dock) */
  extraBottom?: number
}) {
  const { colors, sizes, spacing } = useTheme()
  const insets = useSafeAreaInsets()
  const bottom =
    extraBottom +
    (withDock
      ? sizes.screen.contentBottomWithDock + insets.bottom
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
        {header ? (
          <View style={{ paddingTop: insets.top, backgroundColor: colors.surface.glass }}>{header}</View>
        ) : null}
        <View
          style={[
            { paddingHorizontal: sizes.screen.paddingX, paddingTop: spacing[2], gap: sizes.screen.sectionGap },
            contentStyle,
          ]}
        >
          {children}
        </View>
      </ScrollView>
      {footer}
    </View>
  )
}

/* Topbar mobile — avatar + saudação | tema + sino */
export function Topbar({
  name,
  initials,
  onToggleTheme,
  onNotifications,
  unread = 0,
}: {
  name: string
  initials: string
  onToggleTheme: () => void
  onNotifications: () => void
  unread?: number
}) {
  const { colors, sizes, spacing, fonts, fontSize, scheme } = useTheme()
  const t = colors.topbar
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[2.5],
        paddingLeft: sizes.topbar.paddingLeft,
        paddingRight: sizes.topbar.paddingRight,
        paddingVertical: sizes.topbar.paddingY,
        backgroundColor: t.background,
      }}
    >
      <View
        style={{
          width: sizes.avatar,
          height: sizes.avatar,
          borderRadius: sizes.avatar / 2,
          backgroundColor: t.avatarBackground,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text variant="bodyStrong" color={t.avatarText} style={{ fontFamily: fonts.extrabold }}>
          {initials}
        </Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text variant="captionStrong" color={t.greeting}>
          Olá,
        </Text>
        <Text
          variant="bodyStrong"
          color={t.name}
          numberOfLines={1}
          style={{ fontSize: fontSize.md, fontFamily: fonts.extrabold }}
        >
          {name}
        </Text>
      </View>
      <IconButton
        icon={scheme === "dark" ? Sun : Moon}
        onPress={onToggleTheme}
        accessibilityLabel={scheme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
      />
      <IconButton
        icon={Bell}
        onPress={onNotifications}
        accessibilityLabel={`Notificações, ${unread} não lidas`}
        badge={unread}
      />
    </View>
  )
}

/* Header de telas internas (sem dock) */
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

/* Rodapé fixo (onboarding, formulários, execução de treino) */
export function StickyFooter({ children, aboveDock }: { children: ReactNode; aboveDock?: boolean }) {
  const { colors, spacing, sizes, zIndex } = useTheme()
  const insets = useSafeAreaInsets()
  return (
    <View
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: aboveDock
          ? sizes.dock.itemHeight + sizes.dock.padding * 2 + sizes.dock.bottomOffset + insets.bottom
          : 0,
        zIndex: zIndex.footer,
        paddingHorizontal: sizes.screen.paddingX,
        paddingTop: spacing[3],
        paddingBottom: aboveDock ? spacing[3] : Math.max(insets.bottom, spacing[4]),
        backgroundColor: colors.surface.glass,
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

/* Linha chave/valor usada em resumos */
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
