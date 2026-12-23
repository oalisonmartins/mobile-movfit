import type { LucideIcon } from "lucide-react-native"
import { Icon } from "./icon"
import { Label } from "./label"
import { Root, type RootProps } from "./root"
import { Spinner } from "./spinner"

interface PresetProps extends Omit<RootProps, "children"> {
  label: string
  icon?: LucideIcon
  iconRight?: LucideIcon
}

export function Preset({
  label,
  icon,
  iconRight,
  isLoading,
  accessibilityLabel,
  ...rootProps
}: PresetProps) {
  return (
    <Root
      {...rootProps}
      isLoading={isLoading}
      accessibilityLabel={accessibilityLabel ?? label}
    >
      {isLoading ? <Spinner /> : icon && <Icon icon={icon} />}

      <Label>{label}</Label>

      {iconRight && <Icon icon={iconRight} />}
    </Root>
  )
}
