import { Icon } from "./Icon"
import { IconButton } from "./IconButton"
import { Label } from "./Label"
import { Preset } from "./Preset"
import { Root } from "./Root"
import { Spinner } from "./Spinner"

export const Button = Object.assign(Preset, {
  Root,
  Icon,
  Label,
  Spinner,
})

export type { ButtonSize, ButtonVariant } from "./types"
export { IconButton }
