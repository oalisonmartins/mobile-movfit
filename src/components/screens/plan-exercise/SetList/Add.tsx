import { Plus } from "lucide-react-native"
import { Button } from "@/components/common/Button"

type Props = {
  label: string
  isDisabled: boolean
  onPress: () => void
}

export const Add = ({ label, isDisabled, onPress }: Props) => (
  <Button
    label={label}
    icon={Plus}
    variant="ghost"
    disabled={isDisabled}
    onPress={onPress}
  />
)
