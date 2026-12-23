import { Input, InputProps } from "./input"

interface UnitInputProps extends InputProps {
  unit: string
}

export function UnitInput(props: UnitInputProps) {
  return <Input keyboardType="decimal-pad" {...props} />
}
