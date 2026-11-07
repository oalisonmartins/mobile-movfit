import { Check } from "lucide-react-native"
import { View } from "react-native"
import { sizes } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { styles } from "./styles"

type Props = {
  selected: boolean
}

export const CheckIndicator = ({ selected }: Props) => {
  const {
    colors: { choice },
  } = useTheme()

  return (
    <View
      style={[
        styles.check,
        {
          borderColor: selected ? choice.selectedBorder : choice.border,
          backgroundColor: selected ? choice.checkBackground : "transparent",
        },
      ]}
    >
      {selected ? <Check size={sizes.icon.xs} color={choice.checkIcon} strokeWidth={3} /> : null}
    </View>
  )
}
