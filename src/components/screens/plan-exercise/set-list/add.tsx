import { Plus } from "lucide-react-native"
import { Button } from "@/components/shared/button"

interface AddProps {
  label: string
  isDisabled: boolean
  onPress: () => void
}

export const Add = ({ label, isDisabled, onPress }: AddProps) => (
  <Button
    label={label}
    icon={Plus}
    variant="ghost"
    isDisabled={isDisabled}
    onPress={onPress}
  />
)
