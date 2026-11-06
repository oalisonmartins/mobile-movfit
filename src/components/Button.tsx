import type { LucideIcon } from "lucide-react-native"
import { ActivityIndicator, Pressable, type StyleProp, View, type ViewStyle } from "react-native"
import { useTheme } from "@/contexts/theme"
import { Text } from "./Text"

// Quatro níveis de ênfase, todos tirados da paleta:
// primary = Violeta preenchido (a ação do bloco) · outline = superfície + borda de
// controle (a alternativa) · ghost = só rótulo em Violeta (ação terciária) ·
// destructive = vermelho preenchido (só dentro de confirmação).
// Ver `docs/DESIGN_GUIDELINES.md` G11.
export type ButtonVariant = "primary" | "outline" | "ghost" | "destructive"
export type ButtonSize = "sm" | "default" | "lg"

export interface ButtonProps {
  label: string
  onPress?: () => void
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: LucideIcon
  iconRight?: LucideIcon
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  style?: StyleProp<ViewStyle>
  accessibilityLabel?: string
}

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "default",
  icon: Icon,
  iconRight: IconRight,
  loading,
  disabled,
  fullWidth,
  style,
  accessibilityLabel,
}: ButtonProps) {
  const { colors, shadows, sizes, radii, spacing, motion, fontSize } = useTheme()
  const b = colors.button

  // Bloqueado é bloqueado: `disabled` e `loading` têm a mesma aparência inerte,
  // porque nos dois casos o toque não faz nada. O que os separa é o conteúdo (o
  // spinner) e o estado de acessibilidade (`busy`), não a cor.
  //
  // O tom inerte vem da família neutra (`colors.disabled`), não de `opacity`. A
  // opacidade compunha rótulo e preenchimento contra o fundo da tela ao mesmo
  // tempo e derrubava o texto branco do botão principal para 2,45:1 no claro;
  // assim o rótulo fica em 5,2:1 nos dois modos e quem diz "inerte" é a cor.
  const isLoading = !!loading
  const isBlocked = !!disabled || isLoading

  const v = isBlocked ? { ...colors.disabled, backgroundPressed: colors.disabled.background } : b[variant]

  // Só o principal tem elevação — é o que o torna o destaque do bloco. As outras
  // variantes ficam no plano da superfície.
  const shadow = !isBlocked && variant === "primary" ? shadows.cta : shadows.none
  const iconSize = size === "sm" ? sizes.icon.sm : sizes.icon.md
  const radius = radii.control

  const content = (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing[2],
        height: "100%",
        paddingHorizontal: sizes.button.paddingX[size],
      }}
    >
      {loading ? (
        <ActivityIndicator color={v.text} size="small" />
      ) : Icon ? (
        <Icon size={iconSize} color={v.text} strokeWidth={2.2} />
      ) : null}
      <Text
        variant={size === "sm" ? "label" : "bodyStrong"}
        color={v.text}
        style={size === "lg" ? { fontSize: fontSize.md } : undefined}
        numberOfLines={1}
      >
        {label}
      </Text>
      {IconRight ? <IconRight size={iconSize} color={v.text} strokeWidth={2.2} /> : null}
    </View>
  )

  return (
    <Pressable
      onPress={onPress}
      disabled={isBlocked}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isBlocked, busy: isLoading }}
      hitSlop={size === "sm" ? spacing[1] : 0}
      style={({ pressed }) => [
        {
          height: sizes.button[size],
          borderRadius: radius,
          backgroundColor: pressed ? v.backgroundPressed : v.background,
          borderWidth: v.border === "transparent" ? 0 : 1,
          borderColor: v.border,
          alignSelf: fullWidth ? "stretch" : "auto",
          transform: [{ scale: pressed ? motion.pressedScale : 1 }],
        },
        shadow,
        style,
      ]}
    >
      {content}
    </Pressable>
  )
}

export function IconButton({
  icon: Icon,
  onPress,
  accessibilityLabel,
  badge,
  size,
  tone = "card",
  iconColor,
}: {
  icon: LucideIcon
  onPress?: () => void
  accessibilityLabel: string
  badge?: number
  size?: number
  tone?: "card" | "track" | "ghost"
  iconColor?: string
}) {
  const { colors, sizes, spacing, fontSize, motion } = useTheme()
  const s = size ?? sizes.iconButton
  const ib = colors.topbar.iconButton
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={Math.max(0, (sizes.minTouch - s) / 2)}
      style={({ pressed }) => ({
        width: s,
        height: s,
        borderRadius: s / 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor:
          tone === "card" ? ib.background : tone === "track" ? colors.sheet.closeButton.background : "transparent",
        borderWidth: tone === "card" ? 1 : 0,
        borderColor: ib.border,
        opacity: pressed ? motion.pressedOpacity : 1,
      })}
    >
      <Icon size={sizes.icon.md} color={iconColor ?? ib.icon} strokeWidth={2} />
      {badge ? (
        <View
          style={{
            position: "absolute",
            top: spacing[1],
            right: spacing[1],
            minWidth: sizes.icon.sm,
            height: sizes.icon.sm,
            paddingHorizontal: 3,
            borderRadius: sizes.icon.sm / 2,
            backgroundColor: colors.topbar.badge.background,
            borderWidth: 2,
            borderColor: colors.topbar.badge.border,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text
            variant="micro"
            color={colors.topbar.badge.text}
            style={{ fontSize: fontSize["2xs"] - 2, lineHeight: 11 }}
          >
            {badge > 9 ? "9+" : badge}
          </Text>
        </View>
      ) : null}
    </Pressable>
  )
}
