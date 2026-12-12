import { useState } from "react"

// Cada item selecionado ocupa um slot fixo da paleta: remover um item libera só o slot dele,
// então as demais séries mantêm a cor (a cor acompanha a entidade, não a posição na lista).
export const useColorSlots = <T extends string>(capacity: number) => {
  const [slots, setSlots] = useState<(T | null)[]>(() =>
    Array(capacity).fill(null),
  )

  const selected = slots.filter((slot): slot is T => slot !== null)

  const toggle = (key: T) => {
    setSlots(current => {
      const index = current.indexOf(key)

      if (index >= 0) {
        return current.map((slot, i) => (i === index ? null : slot))
      }

      const free = current.indexOf(null)

      return free < 0
        ? current
        : current.map((slot, i) => (i === free ? key : slot))
    })
  }

  const reset = (keys: T[]) => {
    setSlots(Array.from({ length: capacity }, (_, i) => keys[i] ?? null))
  }

  return {
    selected,
    isFull: selected.length >= capacity,
    slotOf: (key: T) => slots.indexOf(key),
    toggle,
    reset,
  }
}
