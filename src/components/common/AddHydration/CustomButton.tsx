import { Plus } from "lucide-react-native"
import { PressableProps } from "react-native"
import { HydrationButton } from "@/components/common/HydrationButton"

type Props = PressableProps

export const CustomButton = ({ ...props }: Props) => {
  return (
    <HydrationButton
      {...props}
      label="Outro"
      icon={Plus}
      accessibilityLabel="Registrar outro valor"
      onPress={props.onPress}
    />
  )
}
