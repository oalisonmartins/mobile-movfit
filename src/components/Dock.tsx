import { BlurView } from "expo-blur"
import { LinearGradient } from "expo-linear-gradient"
import type { BottomTabBarProps } from "expo-router/tabs"
import { Droplet, Dumbbell, LayoutDashboard, LayoutGrid, Salad } from "lucide-react-native"
import { useEffect, useRef, useState } from "react"
import { Animated, Pressable, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { useTheme } from "@/theme/ThemeProvider"
import { MoreSheet } from "./MoreSheet"
import { type IconComponent, Text } from "./Text"

const SLOTS: { name: string; label: string; icon: IconComponent; center?: boolean }[] = [
  { name: "index", label: "Dashboard", icon: LayoutDashboard },
  { name: "dieta", label: "Dieta", icon: Salad },
  { name: "treino", label: "Treino", icon: Dumbbell, center: true },
  { name: "hidratacao", label: "Hidratação", icon: Droplet },
  { name: "mais", label: "Mais", icon: LayoutGrid },
]

/** Telas abertas pelo "Mais" — mantêm o slot "Mais" ativo */
export const MORE_ROUTES = ["peso", "medidas", "preferencias", "assinatura", "configuracoes"]

/** Dock flutuante (tabBar customizada) */
export function Dock({ state, navigation }: BottomTabBarProps) {
  const { colors, sizes, radii, shadows, zIndex } = useTheme()
  const insets = useSafeAreaInsets()
  const [moreOpen, setMoreOpen] = useState(false)
  const d = colors.dock

  const current = state.routes[state.index]?.name ?? "index"
  const active = MORE_ROUTES.includes(current) ? "mais" : current

  const go = (name: string) => {
    if (name === "mais") {
      setMoreOpen(true)
      return
    }
    const route = state.routes.find(r => r.name === name)
    if (!route) return
    const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true })
    if (!event.defaultPrevented) navigation.navigate(name)
  }

  return (
    <>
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
        <View style={[{ borderRadius: radii["4xl"] }, shadows.cardHover]}>
          <View
            accessibilityRole="tablist"
            style={{
              flexDirection: "row",
              alignItems: "center",
              padding: sizes.dock.padding,
              borderRadius: radii["4xl"],
              borderWidth: 1,
              borderColor: d.border,
              overflow: "hidden",
            }}
          >
            <BlurView
              intensity={30}
              tint={d.blurTint === "dark" ? "dark" : "light"}
              style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
            />
            <View
              style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: d.background }}
            />
            {SLOTS.map(slot =>
              slot.center ? (
                <View key={slot.name} style={{ width: sizes.dock.itemWidth, height: sizes.dock.itemHeight }} />
              ) : (
                <DockItem
                  key={slot.name}
                  label={slot.label}
                  icon={slot.icon}
                  active={active === slot.name}
                  onPress={() => go(slot.name)}
                />
              ),
            )}
          </View>
          <CenterButton active={active === "treino"} onPress={() => go("treino")} />
        </View>
      </View>
      <MoreSheet visible={moreOpen} onClose={() => setMoreOpen(false)} />
    </>
  )
}

function DockItem({
  label,
  icon: Icon,
  active,
  onPress,
}: {
  label: string
  icon: IconComponent
  active: boolean
  onPress: () => void
}) {
  const { colors, sizes, radii, motion, reduceMotion, spacing } = useTheme()
  const d = colors.dock
  const pill = useRef(new Animated.Value(active ? 1 : 0)).current

  useEffect(() => {
    Animated.timing(pill, {
      toValue: active ? 1 : 0,
      duration: reduceMotion ? 0 : motion.base,
      useNativeDriver: true,
    }).start()
  }, [active, pill, reduceMotion, motion.base])

  const fg = active ? d.itemActive.icon : d.item.icon
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      style={{
        width: sizes.dock.itemWidth,
        height: sizes.dock.itemHeight,
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
      }}
    >
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          left: spacing[0.5],
          right: spacing[0.5],
          bottom: 0,
          borderRadius: radii["3xl"],
          backgroundColor: d.itemActive.background,
          opacity: pill,
        }}
      />
      <Icon size={sizes.dock.iconSize} color={fg} strokeWidth={active ? 2.4 : 2} />
      <Text variant="dockLabel" color={active ? d.itemActive.label : d.item.label} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  )
}

/** Botão central "Treino": círculo com gradiente, elevado acima da dock */
function CenterButton({ active, onPress }: { active: boolean; onPress: () => void }) {
  const { colors, sizes, gradients, shadows, motion } = useTheme()
  const c = colors.dock.center
  const size = sizes.dock.centerSize
  const ring = sizes.dock.centerRing
  // Posição do slot central (3º de 5)
  const left = sizes.dock.padding + sizes.dock.itemWidth * 2 + (sizes.dock.itemWidth - size) / 2 - ring
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityLabel="Treino"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => ({
        position: "absolute",
        top: sizes.dock.padding - sizes.dock.centerLift,
        left,
        alignItems: "center",
        transform: [{ scale: pressed ? motion.pressedScale : 1 }],
      })}
    >
      <View
        style={[
          {
            width: size + ring * 2,
            height: size + ring * 2,
            borderRadius: (size + ring * 2) / 2,
            backgroundColor: c.ring,
            padding: ring,
          },
          shadows.glow,
        ]}
      >
        <LinearGradient
          colors={c.gradient}
          start={gradients.brandAngle.start}
          end={gradients.brandAngle.end}
          style={{ width: size, height: size, borderRadius: size / 2, alignItems: "center", justifyContent: "center" }}
        >
          <Dumbbell size={sizes.dock.iconSize + 2} color={c.icon} strokeWidth={2.4} />
        </LinearGradient>
      </View>
      <Text variant="dockLabel" color={active ? c.labelActive : c.label} style={{ marginTop: -6 }}>
        Treino
      </Text>
    </Pressable>
  )
}
