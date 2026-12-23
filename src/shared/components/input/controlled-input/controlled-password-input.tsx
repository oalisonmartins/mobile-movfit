import {
  FieldPath,
  FieldValues,
  UseControllerProps,
  useController,
} from "react-hook-form"
import {
  PasswordInput,
  PasswordInputProps,
} from "@/shared/components/input/password-input"

interface ControlledPasswordInputProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> extends Omit<
      PasswordInputProps,
      | "value"
      | "defaultValue"
      | "onChangeText"
      | "onBlur"
      | "error"
      | "aria-disabled"
    >,
    UseControllerProps<TFieldValues, TName> {}

export function ControlledPasswordInput<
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
}: ControlledPasswordInputProps<TFieldValues, TName>) {
  const { field, fieldState } = useController({
    control,
    name,
    rules,
    shouldUnregister,
    defaultValue,
    disabled,
  })

  return (
    <PasswordInput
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
