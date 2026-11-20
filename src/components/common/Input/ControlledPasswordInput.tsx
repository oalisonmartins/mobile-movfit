import {
  FieldPath,
  FieldValues,
  UseControllerProps,
  useController,
} from "react-hook-form"
import { PasswordInput, PasswordInputProps } from "./PasswordInput"

type Props<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = Omit<PasswordInputProps, "value" | "defaultValue"> &
  UseControllerProps<TFieldValues, TName>

export const ControlledPasswordInput = <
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
}: Props<TFieldValues, TName>) => {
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
      aria-disabled={field.disabled}
    />
  )
}
