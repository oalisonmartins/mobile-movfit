import {
  type FieldPath,
  type FieldValues,
  type UseControllerProps,
  useController,
} from "react-hook-form"
import { Input, type InputProps } from "@/shared/components/input/input"

interface ControlledInputProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> extends Omit<
      InputProps,
      | "value"
      | "defaultValue"
      | "onChangeText"
      | "onBlur"
      | "error"
      | "aria-disabled"
    >,
    UseControllerProps<TFieldValues, TName> {}

export function ControlledInput<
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
}: ControlledInputProps<TFieldValues, TName>) {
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
      editable={!field.disabled && props.editable !== false}
      aria-disabled={field.disabled}
    />
  )
}
