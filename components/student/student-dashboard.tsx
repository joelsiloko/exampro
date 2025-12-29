"use client"

import { useState } from "react"
import ExamBrowser from "./exam-browser"
import StudentStats from "./student-stats"

interface StudentDashboardProps {
  userId: string
  isPremium: boolean
}

export default function StudentDashboard({ userId, isPremium }: StudentDashboardProps) {
  const [activeView, setActiveView] = useState<"browse" | "recent" | "favorites">("browse")

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a0e27" }}>
      {/* Header */}
      <div className="border-b" style={{ borderColor: "#1a1f3a" }}>
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold" style={{ color: "#ffffff" }}>
                Welcome Back!
              </h1>
              <p className="mt-2" style={{ color: "#7a8dc8" }}>
                Let's practice some exams today
              </p>
            </div>
            <div className="flex gap-3">
              {isPremium && (
                <div
                  className="inline-block px-4 py-2 rounded-lg"
                  style={{ backgroundColor: "#14c7a3", color: "#0a0e27" }}
                >
                  <span className="text-sm font-semibold">Premium</span>
                </div>
              )}
              <button
                className="px-6 py-2 rounded-lg font-semibold"
                style={{ backgroundColor: "#1a1f3a", color: "#7a8dc8" }}
              >
                Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <StudentStats userId={userId} />
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-4 border-b" style={{ borderColor: "#1a1f3a" }}>
          <button
            onClick={() => setActiveView("browse")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeView === "browse" ? "#14c7a3" : "transparent",
              color: activeView === "browse" ? "#14c7a3" : "#7a8dc8",
            }}
          >
            <span className="font-semibold">Browse Exams</span>
          </button>
          <button
            onClick={() => setActiveView("recent")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeView === "recent" ? "#14c7a3" : "transparent",
              color: activeView === "recent" ? "#14c7a3" : "#7a8dc8",
            }}
          >
            <span className="font-semibold">Recent</span>
          </button>
          <button
            onClick={() => setActiveView("favorites")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeView === "favorites" ? "#14c7a3" : "transparent",
              color: activeView === "favorites" ? "#14c7a3" : "#7a8dc8",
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
          <div className="p-8 rounded-xl" style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}>
            <p style={{ color: "#7a8dc8" }}>Your recent exams will appear here</p>
          </div>
        )}
        {activeView === "favorites" && (
          <div className="p-8 rounded-xl" style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}>
            <p style={{ color: "#7a8dc8" }}>Your favorite questions will appear here</p>
          </div>
        )}
      </div>
    </div>
  )
}
