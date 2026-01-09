"use client"

import { useState, useEffect } from "react"

interface Analytics {
  totalUsers: number
  premiumUsers: number
  freeUsers: number
  totalExams: number
  totalAttempts: number
  averageScore: number
  recentSignups: Array<{ email: string; createdAt: string }>
}

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await fetch("/api/admin/analytics")
        const data = await res.json()
        setAnalytics(data)
      } catch (error) {
        console.error("[v0] Error fetching analytics:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border border-border p-8">
        <p className="text-muted-foreground">Loading analytics...</p>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="bg-card rounded-lg border border-border p-8">
        <p className="text-muted-foreground">Failed to load analytics</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-card rounded-lg border border-border p-6">
          <p className="text-sm text-muted-foreground mb-2">Total Users</p>
          <p className="text-3xl font-bold text-primary">{analytics.totalUsers}</p>
          <p className="text-xs text-muted-foreground mt-2">
            {analytics.premiumUsers} premium • {analytics.freeUsers} free
          </p>
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <p className="text-sm text-muted-foreground mb-2">Total Exams</p>
          <p className="text-3xl font-bold text-primary">{analytics.totalExams}</p>
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <p className="text-sm text-muted-foreground mb-2">Average Score</p>
          <p className="text-3xl font-bold text-primary">{analytics.averageScore.toFixed(1)}%</p>
          <p className="text-xs text-muted-foreground mt-2">{analytics.totalAttempts} attempts</p>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-bold mb-4 text-foreground">Recent Signups</h3>
        <div className="space-y-2">
          {analytics.recentSignups.slice(0, 10).map((signup, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <p className="text-sm text-foreground">{signup.email}</p>
              <p className="text-xs text-muted-foreground">{new Date(signup.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
