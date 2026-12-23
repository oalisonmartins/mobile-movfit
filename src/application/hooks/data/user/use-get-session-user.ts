import { useQuery } from "@tanstack/react-query"
import { meOptions } from "./use-get-me"

export function useGetSessionUser(enabled: boolean) {
  return useQuery({ ...meOptions(), enabled })
}
