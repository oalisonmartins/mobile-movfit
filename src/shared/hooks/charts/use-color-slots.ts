import { useState } from "react"

// Cada item selecionado ocupa um slot fixo da paleta: remover um item libera só o slot dele,
// então as demais séries mantêm a cor (a cor acompanha a entidade, não a posição na lista).
export function useColorSlots<T extends string>(capacity: number) {
  const [slots, setSlots] = useState<(T | null)[]>(() => {
    return Array(capacity).fill(null)
  })

  const selected = slots.filter((slot): slot is T => {
    return slot !== null
  })

  function toggle(key: T) {
    setSlots(current => {
      const index = current.indexOf(key)

      if (index >= 0) {
        return current.map((slot, i) => {
          return i === index ? null : slot
        })
      }

      const free = current.indexOf(null)

      return free < 0
        ? current
        : current.map((slot, i) => {
            return i === free ? key : slot
          })
    })
  }

  function reset(keys: T[]) {
    setSlots(
      Array.from({ length: capacity }, (_, i) => {
        return keys[i] ?? null
      }),
    )
  }

  return {
    selected,
    isFull: selected.length >= capacity,
    slotOf: (key: T) => {
      return slots.indexOf(key)
    },
    toggle,
    reset,
  }
}
