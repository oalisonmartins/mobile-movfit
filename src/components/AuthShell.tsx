import { LinearGradient } from "expo-linear-gradient"
import { Link } from "expo-router"
import type { ReactNode } from "react"
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg"

import { useTheme } from "@/theme/ThemeProvider"
import { Logo } from "./Logo"
import { Text } from "./Text"

/** Fundo das telas de auth: gradiente night + brilho roxo, formulário em card */
export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  const { colors, radii, spacing, sizes, shadows } = useTheme()
  const a = colors.auth
  const insets = useSafeAreaInsets()

  return (
    <LinearGradient colors={a.gradient} style={{ flex: 1 }}>
      <Svg style={{ position: "absolute", top: 0, left: 0 }} width="100%" height={420} pointerEvents="none">
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="0%" rx="75%" ry="70%">
            <Stop offset="0" stopColor={a.glow} stopOpacity={1} />
            <Stop offset="1" stopColor={a.glow} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="420" fill="url(#glow)" />
      </Svg>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            paddingTop: insets.top + spacing[6],
            paddingBottom: insets.bottom + spacing[6],
            paddingHorizontal: sizes.screen.paddingX,
            gap: spacing[6],
          }}
        >
          <View style={{ gap: spacing[4] }}>
            <Logo tone="light" />
            <View style={{ gap: spacing[2] }}>
              <Text variant="eyebrow" color={a.eyebrow}>
                Treino, dieta, água e peso
              </Text>
              <Text variant="value" color={a.headline}>
                Tudo num só lugar — com metas calculadas pra você.
              </Text>
            </View>
          </View>

          <View
            style={[
              {
                backgroundColor: a.formBackground,
                borderRadius: radii["3xl"],
                borderWidth: 1,
                borderColor: a.formBorder,
                padding: spacing[6],
                gap: spacing[5],
              },
              shadows.cardHover,
            ]}
          >
            <View style={{ gap: spacing[1.5] }}>
              <Text variant="pageTitle" accessibilityRole="header">
                {title}
              </Text>
              <Text tone="muted">{subtitle}</Text>
            </View>
            {children}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  )
}

/** Link "Não tem conta? Criar conta" / "Já tem conta? Entrar" */
export function SwitchLink({ label, action, href }: { label: string; action: string; href: "/signup" | "/login" }) {
  const { spacing } = useTheme()
  return (
    <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: spacing[1.5] }}>
      <Text variant="sm" tone="muted">
        {label}
      </Text>
      <Link href={href} replace asChild>
        <Text variant="label" tone="brand" accessibilityRole="link" style={{ paddingVertical: spacing[2.5] }}>
          {action}
        </Text>
      </Link>
    </View>
  )
}
