import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { sizes } from "@/constants/theme"
import { RingChart } from "@/presentation/components/shared/charts"
import { Text } from "@/presentation/components/shared/text"

interface AvatarProps {
  initials: string
  progress: number
  onPress: () => void
}

export const Avatar = ({ initials, progress, onPress }: AvatarProps) => {
  const {
    theme: { colors, sizes, fonts },
  } = useUnistyles()
  const topbar = colors.topbar

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Abrir perfil. ${Math.round(progress * 100)}% do dia concluído`}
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
          <View style={[styles.center, { borderRadius: sizes.avatar / 2 }]}>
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

const styles = StyleSheet.create(theme => ({
  center: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.topbar.avatarBackground,
    width: sizes.avatar,
    height: sizes.avatar,
  },
}))
