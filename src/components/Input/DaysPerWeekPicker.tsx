import { NumberPicker, NumberPickerProps } from "./NumberPicker"

type DaysPerWeekPickerProps = Omit<NumberPickerProps, "min" | "max" | "a11ySuffix"> & {
  min?: number
  max?: number
}

export const DaysPerWeekPicker = ({ min = 1, max = 7, ...props }: DaysPerWeekPickerProps) => {
  return <NumberPicker min={min} max={max} a11ySuffix="dias por semana" {...props} />
}
