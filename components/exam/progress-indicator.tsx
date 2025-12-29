"use client"

interface ProgressIndicatorProps {
  totalQuestions: number
  answeredCount: number
  currentIndex: number
}

export default function ProgressIndicator({ totalQuestions, answeredCount, currentIndex }: ProgressIndicatorProps) {
  const questionStatuses = Array.from({ length: totalQuestions }, (_, i) => {
    if (i === currentIndex) return "current"
    if (i < currentIndex) return "visited"
    return "unvisited"
  })

  return (
    <div className="space-y-2">
      {questionStatuses.map((status, index) => {
        let bgColor = "#1a1f3a"
        let borderColor = "#2a3050"

        if (status === "current") {
          bgColor = "#14c7a3"
          borderColor = "#14c7a3"
        } else if (status === "visited") {
          bgColor = "rgba(20, 199, 163, 0.2)"
          borderColor = "#14c7a3"
        }

        return (
          <div
            key={index}
            className="p-2 rounded border text-center text-xs font-semibold transition-all"
            style={{
              backgroundColor: bgColor,
              borderColor: borderColor,
              color: status === "current" ? "#0a0e27" : "#7a8dc8",
            }}
          >
            Q{index + 1}
          </div>
        )
      })}
    </div>
  )
}
