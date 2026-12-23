import { useEffect, useState } from "react"
import { DEFAULT_DEBOUNCE_DELAY_IN_MS } from "@/shared/constants/debounce"

export function useDebouncedValue<T>(
  value: T,
  delayInMs = DEFAULT_DEBOUNCE_DELAY_IN_MS,
) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedValue(value)
    }, delayInMs)

    return () => {
      clearTimeout(timeoutId)
    }
  }, [value, delayInMs])

  return debouncedValue
}
