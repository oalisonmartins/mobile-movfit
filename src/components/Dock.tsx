import { BlurView } from "expo-blur"
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from "expo-glass-effect"
import * as Haptics from "expo-haptics"
import type { BottomTabBarProps } from "expo-router/tabs"
import { BicepsFlexed, GlassWater, Home, LucideIcon, Menu, UtensilsCrossed, X } from "lucide-react-native"
import { type ReactNode, useEffect, useRef, useState } from "react"
import { Platform, Pressable, StyleProp, useWindowDimensions, View, type ViewStyle } from "react-native"
import Animated, {
  type CSSTransitionProperties,
  cubicBezier,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { useTheme } from "@/contexts/theme"
import { MORE_ITEMS, MoreSheet } from "./MoreSheet"
import { Text } from "./Text"

const SLOTS: { name: string; label: string; icon: LucideIcon; center?: boolean }[] = [
  { name: "index", label: "Início", icon: Home },
  { name: "diet", label: "Dieta", icon: UtensilsCrossed },
  { name: "workout", label: "Treino", icon: BicepsFlexed },
  { name: "hydration", label: "Água", icon: GlassWater },
  { name: "more", label: "Mais", icon: Menu },
]

export const MORE_ROUTES = ["weight", "body-measurements", "preferences", "subscription", "settings"]

const SUPPORTS_LIQUID_GLASS = Platform.OS === "ios" && isLiquidGlassAvailable() && isGlassEffectAPIAvailable()

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

const PILL_SLIDE_SPRING = { duration: 500, dampingRatio: 0.8 }

const PILL_SETTLE_SPRING = { duration: 450, dampingRatio: 0.7 }

const PILL_STRETCH = 1.18

const PRESS_TRANSITION = {
  transitionProperty: "transform",
  transitionDuration: "120ms",
  transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
} as const

const TOGGLE_TRANSITION: CSSTransitionProperties = {
  transitionProperty: ["transform", "opacity"],
  transitionDuration: "220ms",
  transitionTimingFunction: cubicBezier(0.77, 0, 0.175, 1),
}

const getSlotIndex = (name: string) => {
  return SLOTS.findIndex(slot => slot.name === name && !slot.center)
}

export function Dock({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const { colors, sizes, radii, shadows, zIndex, spacing, scheme, reduceMotion } = useTheme()

  const [moreOpen, setMoreOpen] = useState(false)
  const previousSlotIndex = useRef(-1)

  const insets = useSafeAreaInsets()
  const { width: screenWidth } = useWindowDimensions()

  const dock = colors.dock
  const availableItemWidth = (screenWidth - sizes.dock.sideGutter * 2 - sizes.dock.padding * 2) / SLOTS.length
  const itemWidth = Math.min(sizes.dock.itemWidth, availableItemWidth)
  const pillInset = spacing[0.5]
  const pillWidth = itemWidth - pillInset * 2

  const pillX = useSharedValue(0)
  const pillScaleWidth = useSharedValue(pillWidth)
  const pillOpacity = useSharedValue(0)

  const current = state.routes[state.index]?.name ?? "index"
  const active = moreOpen || MORE_ROUTES.includes(current) ? "more" : current

  useEffect(() => {
    const slotIndex = getSlotIndex(active)

    if (slotIndex < 0) {
      pillOpacity.set(withTiming(0, { duration: 150, easing: EASE_OUT }))
      previousSlotIndex.current = slotIndex
      return
    }

    const targetX = sizes.dock.padding + slotIndex * itemWidth + pillInset
    const wasHidden = previousSlotIndex.current < 0

    if (wasHidden || reduceMotion) {
      pillX.set(targetX)
      pillScaleWidth.set(pillWidth)
    } else {
      pillX.set(withSpring(targetX, PILL_SLIDE_SPRING))
      pillScaleWidth.set(
        withSequence(
          withTiming(pillWidth * PILL_STRETCH, { duration: 140, easing: EASE_OUT }),
          withSpring(pillWidth, PILL_SETTLE_SPRING),
        ),
      )
    }

    pillOpacity.set(withTiming(1, { duration: 150, easing: EASE_OUT }))
    previousSlotIndex.current = slotIndex
  }, [active, itemWidth, pillWidth, pillInset, sizes.dock.padding, reduceMotion, pillX, pillScaleWidth, pillOpacity])

  const pillStyle = useAnimatedStyle(() => {
    const width = pillScaleWidth.get()

    return {
      width,
      opacity: pillOpacity.get(),
      transform: [
        {
          translateX: pillX.get() - (width - pillWidth) / 2,
        },
      ],
    }
  })

  const go = (name: string) => {
    if (name === "more") {
      Haptics.selectionAsync()
      setMoreOpen(open => !open)
      return
    }

    setMoreOpen(false)

    const route = state.routes.find(r => r.name === name)

    if (!route) {
      return
    }

    const event = emitter.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    })

    if (event.defaultPrevented) {
      return
    }

    if (name !== current) {
      Haptics.selectionAsync()
    }

    navigateToTab(route.key)
  }

  const barStyle: ViewStyle = {
    flexDirection: "row",
    alignItems: "center",
    padding: sizes.dock.padding,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: dock.border,
  }

  const items = (
    <>
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: "absolute",
            top: sizes.dock.padding,
            left: 0,
            height: sizes.dock.itemHeight,
            borderRadius: radii.full,
            backgroundColor: dock.itemActive.background,
          },
          pillStyle,
        ]}
      />
      {SLOTS.map(slot =>
        slot.center ? (
          <View key={slot.name} style={{ width: itemWidth, height: sizes.dock.itemHeight }} />
        ) : (
          <DockItem
            key={slot.name}
            label={slot.label}
            icon={slot.icon}
            width={itemWidth}
            active={active === slot.name}
            toggled={slot.name === "more" && moreOpen}
            toggledIcon={X}
            toggledLabel="Fechar menu"
            onPress={() => go(slot.name)}
          />
        ),
      )}
    </>
  )

  return (
    <>
      <MoreSheet.Root visible={moreOpen} onClose={() => setMoreOpen(false)}>
        <MoreSheet.Scrim />
        <MoreSheet.Content>
          <MoreSheet.Handle />
          <MoreSheet.Title>Mais opções</MoreSheet.Title>
          <MoreSheet.Grid items={MORE_ITEMS} />
        </MoreSheet.Content>
      </MoreSheet.Root>
      <View
        pointerEvents="box-none"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: insets.bottom + sizes.dock.bottomOffset,
          alignItems: "center",
          zIndex: zIndex.dock,
        }}
      >
        <View style={[{ borderRadius: radii.full }, shadows.cardHover]}>
          <DockSurface style={barStyle} blurTint={dock.blurTint} background={dock.background} colorScheme={scheme}>
            {items}
          </DockSurface>
        </View>
      </View>
    </>
  )
}

function DockSurface({
  style,
  blurTint,
  background,
  colorScheme,
  children,
}: {
  style: StyleProp<ViewStyle>
  blurTint: string
  background: string
  colorScheme: "light" | "dark"
  children: ReactNode
}) {
  if (SUPPORTS_LIQUID_GLASS) {
    return (
      <GlassView
        accessibilityRole="tablist"
        glassEffectStyle="regular"
        colorScheme={colorScheme}
        isInteractive
        style={style}
      >
        {children}
      </GlassView>
    )
  }

  return (
    <View accessibilityRole="tablist" style={[style, { overflow: "hidden" }]}>
      <BlurView
        intensity={30}
        tint={blurTint === "dark" ? "dark" : "light"}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: background }} />
      {children}
    </View>
  )
}

function DockItem({
  label,
  icon: Icon,
  width,
  active,
  toggled = false,
  toggledIcon: ToggledIcon,
  toggledLabel,
  onPress,
}: {
  label: string
  icon: LucideIcon
  width: number
  active: boolean
  toggled?: boolean
  toggledIcon?: LucideIcon
  toggledLabel?: string
  onPress: () => void
}) {
  const { colors, sizes, reduceMotion } = useTheme()
  const [pressed, setPressed] = useState(false)
  const d = colors.dock
  const fg = active ? d.itemActive.icon : d.item.icon
  const strokeWidth = active ? 2.4 : 2
  const scale = pressed && !reduceMotion ? sizes.dock.pressedScale : 1

  const iconStyle = (visible: boolean, hiddenRotation: string) => {
    if (reduceMotion) {
      return { opacity: visible ? 1 : 0 }
    }

    return {
      opacity: visible ? 1 : 0,
      transform: [{ rotate: visible ? "0deg" : hiddenRotation }, { scale: visible ? 1 : 0.6 }],
    }
  }

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      pressRetentionOffset={16}
      accessibilityRole="tab"
      accessibilityLabel={toggled && toggledLabel ? toggledLabel : label}
      accessibilityState={{ selected: active, expanded: ToggledIcon ? toggled : undefined }}
      style={{ width, height: sizes.dock.itemHeight }}
    >
      <Animated.View
        style={[
          {
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            gap: 3,
            transform: [{ scale }],
          },
          PRESS_TRANSITION,
        ]}
      >
        {ToggledIcon ? (
          <View style={{ width: sizes.dock.iconSize, height: sizes.dock.iconSize }}>
            <Animated.View style={[{ position: "absolute" }, iconStyle(!toggled, "90deg"), TOGGLE_TRANSITION]}>
              <Icon size={sizes.dock.iconSize} color={fg} strokeWidth={strokeWidth} />
            </Animated.View>
            <Animated.View style={[{ position: "absolute" }, iconStyle(toggled, "-90deg"), TOGGLE_TRANSITION]}>
              <ToggledIcon size={sizes.dock.iconSize} color={fg} strokeWidth={strokeWidth} />
            </Animated.View>
          </View>
        ) : (
          <Icon size={sizes.dock.iconSize} color={fg} strokeWidth={strokeWidth} />
        )}
        <Text variant="dockLabel" color={active ? d.itemActive.label : d.item.label} numberOfLines={1}>
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  )
}
