import { useEffect, useRef, useState } from 'react'

const DEFAULT_MIN_MS = 1500

export function useMinLoading(
  isPending: boolean,
  minMs = DEFAULT_MIN_MS,
): boolean {
  const [active, setActive] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (isPending) {
      if (timerRef.current) clearTimeout(timerRef.current)
      setActive(true)
    } else if (active) {
      timerRef.current = setTimeout(() => setActive(false), minMs)
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [isPending, active, minMs])

  return isPending || active
}
