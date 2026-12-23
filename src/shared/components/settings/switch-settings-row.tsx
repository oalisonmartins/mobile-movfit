import type { LucideIcon } from "lucide-react-native"
import { Switch } from "@/shared/components/input"
import type { ToneName } from "@/shared/theme"
import { SettingsRow } from "./settings-row"

interface SwitchSettingsRowProps {
  icon: LucideIcon
  tone?: ToneName
  label: string
  description?: string
  isEnabled: boolean
  isFirst?: boolean
  onValueChange: (value: boolean) => void
}

export function SwitchSettingsRow({
  icon,
  tone,
  label,
  description,
  isEnabled,
  isFirst,
  onValueChange,
}: SwitchSettingsRowProps) {
  return (
    <SettingsRow
      icon={icon}
      tone={tone}
      label={label}
      description={description}
      isFirst={isFirst}
      accessibilityRole="switch"
      accessibilityState={{ checked: isEnabled }}
      onPress={() => {
        onValueChange(!isEnabled)
      }}
      trailing={
        <Switch
          isEnabled={isEnabled}
          onValueChange={onValueChange}
          accessibilityLabel={label}
        />
      }
    />
  )
}
