"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import ExamBrowser from "./exam-browser"
import StudentStats from "./student-stats"

interface StudentDashboardProps {
  userId: string
  isPremium: boolean
}

export default function StudentDashboard({ userId, isPremium }: StudentDashboardProps) {
  const [activeView, setActiveView] = useState<"browse" | "recent" | "favorites">("browse")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogout = async () => {
    setIsLoading(true)
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      router.push("/login")
    } catch (error) {
      console.error("[v0] Logout error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Welcome Back!</h1>
              <p className="mt-1 text-muted-foreground">Let's practice some exams today</p>
            </div>
            <div className="flex gap-3">
              {isPremium && <div className="px-4 py-2 rounded-lg bg-primary text-primary-foreground">Premium</div>}
              <button
                onClick={() => router.push("/settings")}
                className="px-4 py-2 rounded-lg border border-border text-foreground hover:bg-secondary transition"
              >
                Settings
              </button>
              <button
                onClick={handleLogout}
                disabled={isLoading}
                className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-50"
              >
                {isLoading ? "..." : "Logout"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <StudentStats userId={userId} />
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-4 border-b">
          <button
            onClick={() => setActiveView("browse")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeView === "browse" ? "rgb(69, 115, 201)" : "transparent",
              color: activeView === "browse" ? "rgb(69, 115, 201)" : "rgb(107, 114, 128)",
            }}
          >
            <span className="font-semibold">Browse Exams</span>
          </button>
          <button
            onClick={() => setActiveView("recent")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeView === "recent" ? "rgb(69, 115, 201)" : "transparent",
              color: activeView === "recent" ? "rgb(69, 115, 201)" : "rgb(107, 114, 128)",
            }}
          >
            <span className="font-semibold">Recent</span>
          </button>
          <button
            onClick={() => setActiveView("favorites")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeView === "favorites" ? "rgb(69, 115, 201)" : "transparent",
              color: activeView === "favorites" ? "rgb(69, 115, 201)" : "rgb(107, 114, 128)",
            }}
          >
            <span className="font-semibold">Favorites</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeView === "browse" && <ExamBrowser userId={userId} />}
        {activeView === "recent" && (
          <div className="p-8 rounded-lg bg-card border border-border">
            <p className="text-muted-foreground">Your recent exams will appear here</p>
          </div>
        )}
        {activeView === "favorites" && (
          <div className="p-8 rounded-lg bg-card border border-border">
            <p className="text-muted-foreground">Your favorite questions will appear here</p>
          </div>
        )}
      </div>
    </div>
  )
}
