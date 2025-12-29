"use client"

interface StudentStatsProps {
  userId: string
}

export default function StudentStats({ userId }: StudentStatsProps) {
  const stats = [
    { label: "Exams Taken", value: "12", change: "+2 this week" },
    { label: "Average Score", value: "76%", change: "+3% from last week" },
    { label: "Accuracy Rate", value: "78%", change: "Steady" },
    { label: "Study Streak", value: "5 days", change: "Keep it up!" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="p-6 rounded-xl border"
          style={{ backgroundColor: "#0f1229", borderColor: "#1a1f3a" }}
        >
          <p style={{ color: "#7a8dc8" }} className="text-sm font-semibold mb-2">
            {stat.label}
          </p>
          <p className="text-3xl font-bold mb-1" style={{ color: "#ffffff" }}>
            {stat.value}
          </p>
          <p style={{ color: "#14c7a3" }} className="text-xs font-medium">
            {stat.change}
          </p>
        </div>
      ))}
    </div>
  )
}
