import { Plus } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { DIET_COPY } from "@/presentation/copies/screens/diet"
import { Button } from "@/shared/components/button"
import { Icon } from "@/shared/components/icon"
import { motion, radii, sizes, spacing } from "@/shared/theme"

interface LogFoodActionsProps {
  onLogFood: () => void
  onScan?: () => void
}

export function LogFoodActions({ onLogFood, onScan }: LogFoodActionsProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <View style={styles.primary}>
        <Button
          label={DIET_COPY.logFood}
          icon={Plus}
          size="lg"
          isFullWidth
          onPress={onLogFood}
        />
      </View>

      {!!onScan && (
        <Pressable
          onPress={onScan}
          accessibilityRole="button"
          accessibilityLabel={DIET_COPY.scan}
          style={({ pressed }) => {
            return [styles.scan, pressed && styles.pressed]
          }}
        >
          <Icon
            name="barcode"
            size={sizes.icon.lg}
            color={colors.diet.scanIcon}
          />
        </Pressable>
      )}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      gap: spacing[2.5],
    },
    primary: {
      flex: 1,
    },
    scan: {
      width: sizes.button.lg,
      height: sizes.button.lg,
      borderRadius: radii.full,
      borderWidth: 1,
      alignItems: "center",
      justifyContent: "center",
      borderColor: theme.colors.diet.scanBorder,
    },
    pressed: {
      opacity: motion.pressedOpacity,
    },
  }
})
