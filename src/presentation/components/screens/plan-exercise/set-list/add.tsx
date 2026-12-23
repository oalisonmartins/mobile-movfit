import { Plus } from "lucide-react-native"
import { Button } from "@/shared/components/button"

interface AddProps {
  label: string
  isDisabled: boolean
  onPress: () => void
}

export function Add({ label, isDisabled, onPress }: AddProps) {
  return (
    <Button
      label={label}
      icon={Plus}
      variant="ghost"
      isDisabled={isDisabled}
      onPress={onPress}
    />
  )
}
