"use client"

import { useEffect, useState } from "react"

interface ExamTimerProps {
  timeRemaining: number
  onTimeChange: (time: number) => void
}

export default function ExamTimer({ timeRemaining, onTimeChange }: ExamTimerProps) {
  const [time, setTime] = useState(timeRemaining)

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        const newTime = prev - 1
        onTimeChange(newTime)
        return newTime
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [onTimeChange])

  const hours = Math.floor(time / 3600)
  const minutes = Math.floor((time % 3600) / 60)
  const seconds = time % 60

  const isWarning = time < 300
  const isCritical = time < 60

  let color = "#7a8dc8"
  if (isWarning && !isCritical) color = "#f59e0b"
  if (isCritical) color = "#ef4444"

  return (
    <div className="flex items-center gap-4">
      <div className="text-right">
        <p style={{ color: "#7a8dc8" }} className="text-xs mb-1">
          Time Remaining
        </p>
        <p style={{ color }} className="text-2xl font-bold font-mono">
          {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </p>
      </div>
    </div>
  )
}
