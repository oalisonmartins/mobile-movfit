import { type Href, router } from "expo-router"
import { Crown, LogOut, Ruler, Scale, Settings, SlidersHorizontal } from "lucide-react-native"
import { useEffect, useState } from "react"
import { BackHandler, type LayoutChangeEvent, Pressable, View } from "react-native"
import Animated, { cubicBezier, Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { scheduleOnRN } from "react-native-worklets"
import { useTheme } from "@/contexts/theme"
import { useSignout } from "@/hooks/mutations/auth/use-signout"
import { type IconComponent, Text } from "./Text"

type ItemKey = "weight" | "measures" | "preferences" | "plans" | "settings" | "logout"

interface MoreItem {
  key: ItemKey
  label: string
  icon: IconComponent
  href?: Href
}

const ITEMS: MoreItem[] = [
  { key: "weight", label: "Peso", icon: Scale, href: "/weight" },
  { key: "measures", label: "Medidas", icon: Ruler, href: "/body-measurements" },
  { key: "preferences", label: "Preferências", icon: SlidersHorizontal, href: "/preferences" },
  { key: "plans", label: "Assinatura", icon: Crown, href: "/subscription" },
  { key: "settings", label: "Configurações", icon: Settings, href: "/settings" },
  { key: "logout", label: "Sair", icon: LogOut },
]

const COLUMNS = 2

const ROWS = Array.from({ length: Math.ceil(ITEMS.length / COLUMNS) }, (_, rowIndex) => {
  return ITEMS.slice(rowIndex * COLUMNS, rowIndex * COLUMNS + COLUMNS)
})

const EASE_SHEET = Easing.bezier(0.32, 0.72, 0, 1)

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

const PRESS_TRANSITION = {
  transitionProperty: "transform",
  transitionDuration: "120ms",
  transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
} as const

export function MoreSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { colors, radii, spacing, sizes, shadows, zIndex, motion, reduceMotion } = useTheme()
  const insets = useSafeAreaInsets()
  const signout = useSignout()
  const [mounted, setMounted] = useState(visible)
  const progress = useSharedValue(0)
  const sheetHeight = useSharedValue(0)

  const s = colors.sheet

  const dockClearance =
    insets.bottom + sizes.dock.bottomOffset + sizes.dock.itemHeight + sizes.dock.padding * 2 + spacing[3]

  useEffect(() => {
    if (visible) {
      setMounted(true)
      progress.set(withTiming(1, { duration: reduceMotion ? 0 : motion.sheet, easing: EASE_SHEET }))
      return
    }

    progress.set(
      withTiming(0, { duration: reduceMotion ? 0 : motion.slow, easing: EASE_OUT }, finished => {
        if (finished) {
          scheduleOnRN(setMounted, false)
        }
      }),
    )
  }, [visible, reduceMotion, motion.sheet, motion.slow, progress])

  useEffect(() => {
    if (!visible) {
      return
    }

    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      onClose()
      return true
    })

    return () => {
      subscription.remove()
    }
  }, [visible, onClose])

  const scrimStyle = useAnimatedStyle(() => ({
    opacity: progress.get(),
  }))

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.get()) * sheetHeight.get() }],
  }))

  const onSheetLayout = (event: LayoutChangeEvent) => {
    sheetHeight.set(event.nativeEvent.layout.height)
  }

  const press = (item: MoreItem) => {
    onClose()

    if (item.href) {
      router.navigate(item.href)
      return
    }

    signout.mutate()
  }

  if (!mounted) {
    return null
  }

  return (
    <View
      pointerEvents={visible ? "box-none" : "none"}
      style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: zIndex.dockSheet }}
    >
      <Animated.View
        style={[{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: s.scrim }, scrimStyle]}
      >
        <Pressable style={{ flex: 1 }} onPress={onClose} accessibilityRole="button" accessibilityLabel="Fechar" />
      </Animated.View>

      <Animated.View
        accessibilityViewIsModal
        onLayout={onSheetLayout}
        style={[
          {
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: s.background,
            borderTopLeftRadius: radii["3xl"],
            borderTopRightRadius: radii["3xl"],
            paddingTop: spacing[2.5],
            paddingHorizontal: sizes.sheet.paddingX,
            paddingBottom: dockClearance,
          },
          shadows.cardHover,
          sheetStyle,
        ]}
      >
        <View
          style={{
            width: sizes.sheet.handleWidth,
            height: sizes.sheet.handleHeight,
            borderRadius: sizes.sheet.handleHeight,
            backgroundColor: s.handle,
            alignSelf: "center",
            marginBottom: spacing[3.5],
          }}
        />

        <Text variant="sectionTitle" color={s.title} accessibilityRole="header" style={{ marginBottom: spacing[3.5] }}>
          Mais opções
        </Text>

        <View style={{ gap: spacing[2.5] }}>
          {ROWS.map(row => (
            <View key={row.map(item => item.key).join("-")} style={{ flexDirection: "row", gap: spacing[2.5] }}>
              {row.map(item => (
                <MoreTile key={item.key} item={item} onPress={() => press(item)} />
              ))}
            </View>
          ))}
        </View>
      </Animated.View>
    </View>
  )
}

function MoreTile({ item, onPress }: { item: MoreItem; onPress: () => void }) {
  const { colors, radii, spacing, sizes, motion, reduceMotion } = useTheme()
  const [pressed, setPressed] = useState(false)

  const m = colors.moreSheet
  const tone = m.items[item.key]
  const Icon = item.icon
  const labelColor = item.key === "logout" ? m.items.logout.label : m.tile.label
  const scale = pressed && !reduceMotion ? motion.pressedScale : 1

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      pressRetentionOffset={16}
      accessibilityRole="button"
      accessibilityLabel={item.label}
      style={{ flex: 1 }}
    >
      <Animated.View
        style={[
          {
            minHeight: sizes.button.lg + spacing[3],
            flexDirection: "row",
            alignItems: "center",
            gap: spacing[3],
            padding: spacing[3],
            borderRadius: radii.xl,
            borderWidth: 1,
            borderColor: m.tile.border,
            backgroundColor: m.tile.background,
            transform: [{ scale }],
          },
          PRESS_TRANSITION,
        ]}
      >
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: radii.lg,
            backgroundColor: tone.background,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={sizes.icon.lg - 2} color={tone.icon} />
        </View>
        <Text variant="bodyStrong" color={labelColor} numberOfLines={1} style={{ flexShrink: 1 }}>
          {item.label}
        </Text>
      </Animated.View>
    </Pressable>
  )
}
