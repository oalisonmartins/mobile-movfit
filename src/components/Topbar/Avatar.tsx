import { LinearGradient } from "expo-linear-gradient"
import { Pressable, StyleSheet, View } from "react-native"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"

const RING_WIDTH = 2
const RING_GAP = 2

interface AvatarProps {
  initials: string
  onPress: () => void
}

export const Avatar = ({ initials, onPress }: AvatarProps) => {
  const { colors, sizes, gradients, fonts } = useTheme()
  const topbar = colors.topbar
  const outerSize = sizes.avatar + (RING_WIDTH + RING_GAP) * 2
  const innerSize = sizes.avatar + RING_GAP * 2

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Abrir sua conta"
      style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
    >
      <LinearGradient
        colors={gradients.brand}
        start={gradients.brandAngle.start}
        end={gradients.brandAngle.end}
        style={[styles.center, { width: outerSize, height: outerSize, borderRadius: outerSize / 2 }]}
      >
        <View
          style={[
            styles.center,
            { width: innerSize, height: innerSize, borderRadius: innerSize / 2, backgroundColor: topbar.avatarRing },
          ]}
        >
          <View
            style={[
              styles.center,
              {
                width: sizes.avatar,
                height: sizes.avatar,
                borderRadius: sizes.avatar / 2,
                backgroundColor: topbar.avatarBackground,
              },
            ]}
          >
            <Text variant="label" color={topbar.avatarText} style={{ fontFamily: fonts.extrabold }}>
              {initials}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
})
