import { Input, InputProps } from "./Input"

type Props = InputProps & {
  unit: string
}

export const UnitInput = (props: Props) => {
  return <Input keyboardType="decimal-pad" {...props} />
}
