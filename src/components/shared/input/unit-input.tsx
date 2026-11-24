import { Input, InputProps } from "./input"

interface UnitInputProps extends InputProps {
  unit: string
}

export const UnitInput = (props: UnitInputProps) => {
  return <Input keyboardType="decimal-pad" {...props} />
}
