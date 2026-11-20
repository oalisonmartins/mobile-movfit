import { NumberPicker, NumberPickerProps } from "./NumberPicker"

type Props = Omit<NumberPickerProps, "min" | "max" | "a11ySuffix"> & {
  min?: number
  max?: number
}

export const DaysPerWeekPicker = ({ min = 1, max = 7, ...props }: Props) => {
  return (
    <NumberPicker min={min} max={max} a11ySuffix="dias por semana" {...props} />
  )
}
