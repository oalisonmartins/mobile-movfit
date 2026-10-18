import { type Control, Controller, type FieldPath, type FieldValues } from "react-hook-form"

import { Input, type InputProps } from "./Input"

export function FormInput<T extends FieldValues>({
  control,
  name,
  ...props
}: InputProps & { control: Control<T>; name: FieldPath<T> }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Input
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
