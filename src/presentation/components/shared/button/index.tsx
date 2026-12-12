import { Icon } from "./icon"
import { IconButton } from "./icon-button"
import { Label } from "./label"
import { Preset } from "./preset"
import { Root } from "./root"
import { Spinner } from "./spinner"

export const Button = Object.assign(Preset, {
  Root,
  Icon,
  Label,
  Spinner,
})

export type { ButtonSize, ButtonVariant } from "./types"
export { IconButton }
