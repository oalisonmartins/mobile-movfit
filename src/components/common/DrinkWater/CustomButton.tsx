import { Plus } from "lucide-react-native"
import { PressableProps } from "react-native"
import { WaterButton } from "@/components/common/WaterButton"

type Props = PressableProps

export const CustomButton = ({ ...props }: Props) => {
  return (
    <WaterButton
      {...props}
      label="Outro"
      icon={Plus}
      accessibilityLabel="Registrar outro valor"
      onPress={props.onPress}
    />
  )
}
