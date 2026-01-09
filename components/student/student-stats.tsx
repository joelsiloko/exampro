"use client"

import { useEffect, useState } from "react"

interface StudentStatsProps {
  userId: string
}

interface Stats {
  totalExams: number
  averageScore: number
  accuracyRate: number
  recentAttempts: Array<{
    _id: string
    scorePercentage: number
    createdAt: string
  }>
}

export default function StudentStats({ userId }: StudentStatsProps) {
  const [stats, setStats] = useState<Stats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/student/stats")
        const data = await res.json()
        setStats(data)
      } catch (error) {
        console.error("[v0] Fetch stats error:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchStats()
  }, [])

  const defaultStats = [
    { label: "Exams Taken", value: stats?.totalExams || "0" },
    { label: "Average Score", value: `${stats?.averageScore || 0}%` },
    { label: "Accuracy Rate", value: `${stats?.accuracyRate || 0}%` },
    { label: "Study Streak", value: stats?.recentAttempts.length ? "Active" : "Start now!" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {defaultStats.map((stat) => (
        <div
          key={stat.label}
          className="p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition"
        >
          <p className="text-sm font-semibold text-muted-foreground mb-2">{stat.label}</p>
          <p className="text-3xl font-bold text-foreground">{stat.value}</p>
        </div>
      ))}
    </div>
  )
}
