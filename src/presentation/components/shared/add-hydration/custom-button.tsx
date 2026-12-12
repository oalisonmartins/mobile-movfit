import { Plus } from "lucide-react-native"
import { PressableProps } from "react-native"
import { HydrationButton } from "@/presentation/components/shared/hydration-button"

type CustomButtonProps = PressableProps

export const CustomButton = ({ ...props }: CustomButtonProps) => {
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
