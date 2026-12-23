import { Plus } from "lucide-react-native"
import { PressableProps } from "react-native"
import { HydrationButton } from "@/shared/components/hydration-button"

interface CustomButtonProps extends PressableProps {}

export function CustomButton({ ...props }: CustomButtonProps) {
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
