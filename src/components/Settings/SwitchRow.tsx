import type { LucideIcon } from "lucide-react-native"
import type { ToneName } from "@/constants/theme"
import { Switch } from "../Input"
import { Row } from "./Row"

interface SwitchRowProps {
  icon: LucideIcon
  tone?: ToneName
  label: string
  description?: string
  value: boolean
  isFirst?: boolean
  onValueChange: (value: boolean) => void
}

export const SwitchRow = ({ icon, tone, label, description, value, isFirst, onValueChange }: SwitchRowProps) => (
  <Row
    icon={icon}
    tone={tone}
    label={label}
    description={description}
    isFirst={isFirst}
    accessibilityRole="switch"
    accessibilityState={{ checked: value }}
    onPress={() => onValueChange(!value)}
    trailing={<Switch value={value} onValueChange={onValueChange} accessibilityLabel={label} />}
  />
)
