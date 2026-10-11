import { type Control, Controller, type FieldPath, type FieldValues } from "react-hook-form"

import { TextField, type TextFieldProps } from "./Inputs"

/** TextField ligado ao react-hook-form */
export function FormTextField<T extends FieldValues>({
  control,
  name,
  ...props
}: TextFieldProps & { control: Control<T>; name: FieldPath<T> }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextField
          {...props}
          value={field.value === undefined || field.value === null ? "" : String(field.value)}
          onChangeText={field.onChange}
          onBlur={field.onBlur}
          error={fieldState.error?.message}
        />
      )}
    />
  )
}
