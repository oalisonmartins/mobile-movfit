import { router } from "expo-router"
import { ScrollView, View } from "react-native"
import { EdgeInsets } from "react-native-safe-area-context"
import { StyleSheet } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Logo } from "@/components/common/Logo"
import { Text } from "@/components/common/Text"
import { Auth } from "@/components/screens/Auth"
import { sizes, spacing } from "@/constants/theme"

interface WelcomeScreenProps {
  safeAreaInsets: EdgeInsets
}

export const WelcomeScreen = ({ safeAreaInsets }: WelcomeScreenProps) => {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          gap: spacing[6],
          paddingTop: safeAreaInsets.top + spacing[4],
          paddingBottom: Math.max(safeAreaInsets.bottom, spacing[4]),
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
            Responda algumas perguntas e receba metas calculadas para o seu
            corpo e o seu objetivo.
          </Text>
        </View>

        <View style={{ gap: spacing[2] }}>
          <Button
            label="Entrar"
            size="lg"
            fullWidth
            onPress={() => router.push("/(auth)/signin")}
          />
          <Button
            label="Não tenho conta"
            variant="ghost"
            size="lg"
            fullWidth
            onPress={() => router.push("/(auth)/signup")}
          />
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface.background,
  },
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
}))
