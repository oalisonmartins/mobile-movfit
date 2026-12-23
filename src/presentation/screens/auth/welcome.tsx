import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { AuthBrandHero } from "@/presentation/components/screens/auth/auth-brand-hero"
import { WELCOME_COPY } from "@/presentation/copies/screens/welcome"
import { Button } from "@/shared/components/button"
import { Text } from "@/shared/components/text"
import { sizes } from "@/shared/theme"

interface WelcomeScreenProps {
  onCreateAccountPress: () => void
  onSignInPress: () => void
}

export function WelcomeScreen({
  onCreateAccountPress,
  onSignInPress,
}: WelcomeScreenProps) {
  const {
    theme: { spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()

  const paddingBottom = Math.max(insets.bottom, spacing[4]) + spacing[3]
  const paddingTop = insets.top + spacing[8]

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop,
          paddingBottom,
          flexGrow: 1,
          gap: spacing[6],
          paddingHorizontal: sizes.screen.paddingX,
        }}
      >
        <AuthBrandHero
          brandLabel={WELCOME_COPY.brandLabel}
          chips={WELCOME_COPY.areas}
        />

        <View style={styles.texts}>
          <Text variant="price" accessibilityRole="header">
            {WELCOME_COPY.title}
          </Text>
          <Text variant="bodyLg" tone="secondary">
            {WELCOME_COPY.description}
          </Text>
        </View>

        <View style={styles.actions}>
          <Button
            label={WELCOME_COPY.createAccount}
            size="lg"
            isFullWidth
            onPress={onCreateAccountPress}
          />
          <Button
            label={WELCOME_COPY.signin}
            variant="outline"
            size="lg"
            isFullWidth
            onPress={onSignInPress}
          />
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flex: 1,
      backgroundColor: theme.colors.surface.background,
    },
    texts: {
      gap: theme.spacing[2.5],
      paddingHorizontal: theme.spacing[1],
    },
    actions: {
      gap: theme.spacing[2.5],
    },
  }
})
