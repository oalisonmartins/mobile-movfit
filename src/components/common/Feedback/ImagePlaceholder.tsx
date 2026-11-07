import { View } from "react-native"
import { Text } from "@/components/common/Text"
import { useTheme } from "@/contexts/theme"

type Props = {
  label: string
  height?: number
}

export const ImagePlaceholder = ({ label, height = 170 }: Props) => {
  const { colors, radii, fonts, spacing } = useTheme()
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
