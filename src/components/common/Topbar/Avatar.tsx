import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { RingChart } from "@/components/common/Charts"
import { Text } from "@/components/common/Text"

type Props = {
  initials: string
  progress: number
  onPress: () => void
}

export const Avatar = ({ initials, progress, onPress }: Props) => {
  const {
    theme: { colors, sizes, fonts },
  } = useUnistyles()
  const topbar = colors.topbar

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Abrir sua conta. ${Math.round(progress * 100)}% do dia concluído`}
      style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
    >
      <View
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
      >
        <RingChart
          size="avatar"
          progress={progress}
          color={colors.palette.brand}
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
            <Text
              variant="label"
              color={topbar.avatarText}
              style={{ fontFamily: fonts.extrabold }}
            >
              {initials}
            </Text>
          </View>
        </RingChart>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
})
