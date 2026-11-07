import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  label: string
  height?: number
}

export const ImagePlaceholder = ({ label, height = 170 }: Props) => {
  const {
    theme: { colors, radii, fonts, spacing },
  } = useUnistyles()
  const p = colors.workout.run.imagePlaceholder
  return (
    <View
      style={{
        height,
        borderRadius: radii["2xl"],
        borderWidth: 1,
        borderColor: colors.surface.border,
        backgroundColor: p.stripeA,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        variant="caption"
        color={p.label}
        style={{
          backgroundColor: p.labelBackground,
          paddingHorizontal: spacing[2],
          paddingVertical: spacing[1],
          borderRadius: radii.xs,
          fontFamily: fonts.mono,
        }}
      >
        {label}
      </Text>
    </View>
  )
}
