import type { LucideIcon } from "lucide-react-native"
import { Icon } from "./Icon"
import { Label } from "./Label"
import { Root, type Props as RootProps } from "./Root"
import { Spinner } from "./Spinner"

type Props = Omit<RootProps, "children"> & {
  label: string
  icon?: LucideIcon
  iconRight?: LucideIcon
}

export const Preset = ({
  label,
  icon,
  iconRight,
  loading,
  accessibilityLabel,
  ...rootProps
}: Props) => (
  <Root
    {...rootProps}
    loading={loading}
    accessibilityLabel={accessibilityLabel ?? label}
  >
    {loading ? <Spinner /> : icon && <Icon icon={icon} />}
    <Label>{label}</Label>
    {iconRight && <Icon icon={iconRight} />}
  </Root>
)
