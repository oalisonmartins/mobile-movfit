import { type Href, router } from "expo-router"
import { Crown, LogOut, Ruler, Scale, Settings, SlidersHorizontal } from "lucide-react-native"
import { Pressable, View } from "react-native"

import { useSignout } from "@/api/auth"
import { useTheme } from "@/theme/ThemeProvider"
import { BottomSheet } from "./BottomSheet"
import { Button } from "./Button"
import { type IconComponent, Text } from "./Text"

type ItemKey = "weight" | "measures" | "preferences" | "plans" | "settings" | "logout"

const ITEMS: { key: ItemKey; label: string; icon: IconComponent; href?: Href }[] = [
  { key: "weight", label: "Peso", icon: Scale, href: "/peso" },
  { key: "measures", label: "Medidas", icon: Ruler, href: "/medidas" },
  { key: "preferences", label: "Preferências", icon: SlidersHorizontal, href: "/preferencias" },
  { key: "plans", label: "Assinatura", icon: Crown, href: "/assinatura" },
  { key: "settings", label: "Configurações", icon: Settings, href: "/configuracoes" },
  { key: "logout", label: "Sair", icon: LogOut },
]

/** Sheet do slot "Mais" da dock: grade 3×2 + card Premium */
export function MoreSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { colors, radii, spacing, sizes, shadows } = useTheme()
  const m = colors.moreSheet
  const signout = useSignout()

  const press = (item: (typeof ITEMS)[number]) => {
    onClose()
    if (item.href) router.navigate(item.href)
    else signout.mutate()
  }

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Mais opções">
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2.5] }}>
        {ITEMS.map(item => {
          const tone = m.items[item.key]
          const Icon = item.icon
          const labelColor = item.key === "logout" ? m.items.logout.label : m.tile.label
          return (
            <Pressable
              key={item.key}
              onPress={() => press(item)}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              style={({ pressed }) => ({
                width: "31.5%",
                minHeight: 92,
                alignItems: "center",
                justifyContent: "center",
                gap: spacing[2],
                borderRadius: radii.xl,
                borderWidth: 1,
                borderColor: m.tile.border,
                backgroundColor: m.tile.background,
                opacity: pressed ? 0.8 : 1,
              })}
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
              <Text variant="captionStrong" color={labelColor}>
                {item.label}
              </Text>
            </Pressable>
          )
        })}
      </View>

      <View
        style={[
          {
            backgroundColor: m.promo.background,
            borderRadius: radii["2xl"],
            padding: spacing[5],
            gap: spacing[2],
            overflow: "hidden",
          },
          shadows.glow,
        ]}
      >
        <View
          style={{
            position: "absolute",
            top: -60,
            right: -40,
            width: 160,
            height: 160,
            borderRadius: 80,
            backgroundColor: m.promo.glow,
            opacity: 0.45,
          }}
        />
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[2] }}>
          <Crown size={sizes.icon.md} color={m.promo.crown} />
          <Text variant="panelTitle" color={m.promo.title}>
            Movfit Premium
          </Text>
        </View>
        <Text variant="sm" color={m.promo.text}>
          Planos de treino gerados e ilimitados, recálculo automático de metas e lembretes de treino, água e refeições.
        </Text>
        <Button
          label="Conhecer o Premium"
          variant="glow"
          size="sm"
          onPress={() => {
            onClose()
            router.navigate("/assinatura")
          }}
          style={{ marginTop: spacing[1], alignSelf: "flex-start" }}
        />
      </View>
    </BottomSheet>
  )
}
