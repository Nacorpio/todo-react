import { useEffect, useState } from 'react'
import { toDateString } from './tasks.js'

const CHECK_INTERVAL_MS = 60 * 1000

function currentDate() {
  return toDateString(new Date())
}

/**
 * Returns today's date as "YYYY-MM-DD" and updates it when the day changes.
 * @returns The current date.
 */
export function useToday() {
  const [today, setToday] = useState(currentDate)

  useEffect(() => {
    // React skips the re-render when the date is unchanged.
    const timer = setInterval(() => setToday(currentDate()), CHECK_INTERVAL_MS)

    return () => clearInterval(timer)
  }, [])

  return today
}
