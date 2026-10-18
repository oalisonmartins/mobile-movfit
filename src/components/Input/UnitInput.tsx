import { Input, InputProps } from "./Input"

type UnitInputProps = InputProps & {
  unit: string
}

export const UnitInput = (props: UnitInputProps) => {
  return <Input keyboardType="decimal-pad" {...props} />
}
