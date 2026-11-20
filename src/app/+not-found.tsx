import { router, Stack } from "expo-router"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"

const NotFound = () => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          gap: spacing[3],
          padding: sizes.screen.paddingX,
          backgroundColor: colors.surface.background,
        }}
      >
        <Text variant="display" color={colors.status.notFound.code}>
          404
        </Text>

        <Text variant="sectionTitle" style={{ textAlign: "center" }}>
          Página não encontrada
        </Text>

        <Text tone="muted" style={{ textAlign: "center" }}>
          O endereço que você tentou abrir não existe ou foi movido.
        </Text>

        <Button
          label="Voltar ao início"
          onPress={() => router.replace("/")}
          style={{ marginTop: spacing[2] }}
        />
      </View>
    </>
  )
}

export default NotFound
