import { ScrollView, View } from "react-native"
import type { EdgeInsets } from "react-native-safe-area-context"
import { StyleSheet } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { BrandHero } from "@/components/screens/Auth/BrandHero"
import { sizes, spacing } from "@/constants/theme"
import { WELCOME_COPY } from "@/copies/screens/welcome"

interface WelcomeScreenProps {
  safeAreaInsets: EdgeInsets
  onCreateAccountPress: () => void
  onSigninPress: () => void
}

export const WelcomeScreen = ({
  safeAreaInsets,
  onCreateAccountPress,
  onSigninPress,
}: WelcomeScreenProps) => {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          gap: spacing[6],
          paddingTop: safeAreaInsets.top + spacing[8],
          paddingBottom:
            Math.max(safeAreaInsets.bottom, spacing[4]) + spacing[3],
          paddingHorizontal: sizes.screen.paddingX,
        }}
      >
        <BrandHero
          brandLabel={WELCOME_COPY.brandLabel}
          areas={WELCOME_COPY.areas}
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
            fullWidth
            onPress={onCreateAccountPress}
          />
          <Button
            label={WELCOME_COPY.signin}
            variant="outline"
            size="lg"
            fullWidth
            onPress={onSigninPress}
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
  texts: {
    gap: theme.spacing[2.5],
    paddingHorizontal: theme.spacing[1],
  },
  actions: {
    gap: theme.spacing[2.5],
  },
}))
