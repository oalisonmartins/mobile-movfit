import type { LucideIcon } from "lucide-react-native"
import type { ToneName } from "@/constants/theme"
import { Switch } from "@/presentation/components/shared/input"
import { Row } from "./row"

interface SwitchRowProps {
  icon: LucideIcon
  tone?: ToneName
  label: string
  description?: string
  isEnabled: boolean
  isFirst?: boolean
  onValueChange: (value: boolean) => void
}

export const SwitchRow = ({
  icon,
  tone,
  label,
  description,
  isEnabled,
  isFirst,
  onValueChange,
}: SwitchRowProps) => (
  <Row
    icon={icon}
    tone={tone}
    label={label}
    description={description}
    isFirst={isFirst}
    accessibilityRole="switch"
    accessibilityState={{ checked: isEnabled }}
    onPress={() => onValueChange(!isEnabled)}
    trailing={
      <Switch
        isEnabled={isEnabled}
        onValueChange={onValueChange}
        accessibilityLabel={label}
      />
    }
  />
)
