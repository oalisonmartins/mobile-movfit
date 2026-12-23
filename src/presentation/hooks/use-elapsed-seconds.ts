import { useEffect, useState } from "react"

const TICK_IN_MS = 1000

export function useElapsedSeconds(startedAt: string) {
  const startedAtInMs = new Date(startedAt).getTime()
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(Date.now())
    }, TICK_IN_MS)

    return () => {
      clearInterval(intervalId)
    }
  }, [])

  return Math.max(0, Math.floor((now - startedAtInMs) / TICK_IN_MS))
}
