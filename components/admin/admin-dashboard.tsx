"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import FileUploadSection from "./file-upload-section"
import ExamManagement from "./exam-management"
import AdminAnalytics from "./admin-analytics"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"upload" | "manage" | "analytics">("upload")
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
              <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="mt-1 text-muted-foreground">Manage exams and track platform analytics</p>
            </div>
            <button
              onClick={handleLogout}
              disabled={isLoading}
              className="px-4 py-2 rounded-lg font-semibold bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-50"
            >
              {isLoading ? "Logging out..." : "Logout"}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <div className="flex gap-4 border-b">
          <button
            onClick={() => setActiveTab("upload")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeTab === "upload" ? "rgb(69, 115, 201)" : "transparent",
              color: activeTab === "upload" ? "rgb(69, 115, 201)" : "rgb(107, 114, 128)",
            }}
          >
            <span className="font-semibold">Upload Papers</span>
          </button>
          <button
            onClick={() => setActiveTab("manage")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeTab === "manage" ? "rgb(69, 115, 201)" : "transparent",
              color: activeTab === "manage" ? "rgb(69, 115, 201)" : "rgb(107, 114, 128)",
            }}
          >
            <span className="font-semibold">Manage Exams</span>
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeTab === "analytics" ? "rgb(69, 115, 201)" : "transparent",
              color: activeTab === "analytics" ? "rgb(69, 115, 201)" : "rgb(107, 114, 128)",
            }}
          >
            <span className="font-semibold">Analytics</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === "upload" && <FileUploadSection />}
        {activeTab === "manage" && <ExamManagement />}
        {activeTab === "analytics" && <AdminAnalytics />}
      </div>
    </div>
  )
}
