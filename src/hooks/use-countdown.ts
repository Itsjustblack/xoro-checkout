import { useEffect, useState } from 'react'

export function useCountdown(initialSeconds: number | undefined) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds ?? 0)

  useEffect(() => {
    if (initialSeconds !== undefined) {
      setSecondsLeft(initialSeconds)
    }
  }, [initialSeconds])

  useEffect(() => {
    if (secondsLeft <= 0) return

    const interval = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1))
    }, 1000)

    return () => clearInterval(interval)
  }, [secondsLeft])

  const totalSeconds = Math.floor(secondsLeft)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  const formatted = `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`

  return { secondsLeft, hours, minutes, seconds, formatted }
}
