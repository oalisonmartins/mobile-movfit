import { router } from "expo-router"
import { ScrollView, StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Logo } from "@/components/common/Logo"
import { Text } from "@/components/common/Text"
import { Auth } from "@/components/screens/Auth"

const WelcomeScreen = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()

  const goToSignup = () => router.push("/(auth)/signup")
  const goToSignin = () => router.push("/(auth)/signin")

  return (
    <View style={[styles.container, { backgroundColor: colors.surface.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          gap: spacing[6],
          paddingTop: insets.top + spacing[4],
          paddingBottom: Math.max(insets.bottom, spacing[4]),
          paddingHorizontal: sizes.screen.paddingX,
        }}
      >
        <Logo />

        <View style={styles.hero}>
          <Auth.Tiles variant="hero" />
        </View>

        <View style={{ gap: spacing[3] }}>
          <Text variant="price" accessibilityRole="header">
            Treino, dieta, água e peso. Tudo no mesmo lugar.
          </Text>
          <Text variant="bodyLg" tone="muted">
            Responda algumas perguntas e receba metas calculadas para o seu corpo e o seu objetivo.
          </Text>
        </View>

        <View style={{ gap: spacing[2] }}>
          <Button label="Entrar" size="lg" fullWidth onPress={goToSignin} />
          <Button label="Não tenho conta" variant="ghost" size="lg" fullWidth onPress={goToSignup} />
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
})

export default WelcomeScreen
