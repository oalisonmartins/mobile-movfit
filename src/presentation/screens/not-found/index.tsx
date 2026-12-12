import { Compass } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { radii, sizes, spacing } from "@/constants/theme"
import { BrandMark } from "@/presentation/components/shared/brand-mark"
import { Button } from "@/presentation/components/shared/button"
import { Text } from "@/presentation/components/shared/text"
import { NOT_FOUND_COPY } from "@/presentation/copies/screens/not-found"

const BRAND_HEIGHT = 24
const HALO_SIZE = 104
const ICON_SIZE = 44
const ICON_STROKE_WIDTH = 1.6
const CONTENT_PADDING = 28

type Props = {
  onGoHome: () => void
}

export const NotFoundScreen = ({ onGoHome }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const notFound = colors.status.notFound

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface.background,
          paddingTop: insets.top + spacing[10],
          paddingBottom: Math.max(insets.bottom, spacing[6]),
        },
      ]}
    >
      <View style={styles.brand}>
        <BrandMark
          variant="horizontal"
          height={BRAND_HEIGHT}
          color={notFound.brand}
        />
      </View>
      <View style={styles.body}>
        <View style={[styles.halo, { backgroundColor: notFound.halo }]}>
          <Compass
            size={ICON_SIZE}
            strokeWidth={ICON_STROKE_WIDTH}
            color={notFound.icon}
          />
        </View>
        <View style={styles.texts}>
          <Text
            variant="pageTitle"
            accessibilityRole="header"
            style={styles.centered}
          >
            {NOT_FOUND_COPY.title}
          </Text>
          <Text variant="bodyLg" tone="secondary" style={styles.centered}>
            {NOT_FOUND_COPY.description}
          </Text>
        </View>
      </View>
      <Button label={NOT_FOUND_COPY.goHome} size="lg" onPress={onGoHome} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: sizes.screen.paddingX,
  },
  brand: {
    alignItems: "center",
  },
  body: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[5.5],
    paddingHorizontal: CONTENT_PADDING - sizes.screen.paddingX,
  },
  halo: {
    width: HALO_SIZE,
    height: HALO_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    gap: spacing[2],
  },
  centered: {
    textAlign: "center",
  },
})
