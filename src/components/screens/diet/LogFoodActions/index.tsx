import { Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { Icon } from "@/components/common/Icon"
import { motion, radii, sizes, spacing } from "@/constants/theme"
import { DIET_COPY } from "@/copies/screens/diet"

type Props = {
  onLogFood: () => void
  onScan?: () => void
}

export const LogFoodActions = ({ onLogFood, onScan }: Props) => {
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
          fullWidth
          onPress={onLogFood}
        />
      </View>
      {onScan ? (
        <Pressable
          onPress={onScan}
          accessibilityRole="button"
          accessibilityLabel={DIET_COPY.scan}
          style={({ pressed }) => [
            styles.scan,
            { borderColor: colors.diet.scanBorder },
            pressed && styles.pressed,
          ]}
        >
          <Icon
            name="barcode"
            size={sizes.icon.lg}
            color={colors.diet.scanIcon}
          />
        </Pressable>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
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
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
