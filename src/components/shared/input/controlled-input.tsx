import {
  FieldPath,
  FieldValues,
  UseControllerProps,
  useController,
} from "react-hook-form"
import { Input, InputProps } from "./input"

interface ControlledInputProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> extends Omit<InputProps, "value" | "defaultValue">,
    UseControllerProps<TFieldValues, TName> {}

export const ControlledInput = <
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  name,
  control,
  rules,
  shouldUnregister,
  defaultValue,
  disabled,
  ...props
}: ControlledInputProps<TFieldValues, TName>) => {
  const { field, fieldState } = useController({
    control,
    name,
    rules,
    shouldUnregister,
    defaultValue,
    disabled,
  })

  return (
    <Input
      {...props}
      error={fieldState.error?.message}
      ref={field.ref}
      value={field.value}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      aria-disabled={field.disabled}
    />
  )
}
