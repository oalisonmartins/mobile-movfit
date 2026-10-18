import { Select, SelectProps } from "./Select"

export const Combobox = <T extends string>(props: SelectProps<T>) => {
  return <Select searchable {...props} />
}
