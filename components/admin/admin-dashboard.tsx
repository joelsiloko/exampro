"use client"

import { useState } from "react"
import FileUploadSection from "./file-upload-section"
import ExamManagement from "./exam-management"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"upload" | "manage">("upload")

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a0e27" }}>
      {/* Header */}
      <div className="border-b" style={{ borderColor: "#1a1f3a" }}>
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold" style={{ color: "#ffffff" }}>
                Admin Dashboard
              </h1>
              <p className="mt-2" style={{ color: "#7a8dc8" }}>
                Manage exams, upload papers, and configure settings
              </p>
            </div>
            <div className="text-right">
              <div
                className="inline-block px-4 py-2 rounded-lg"
                style={{ backgroundColor: "#14c7a3", color: "#0a0e27" }}
              >
                <span className="text-sm font-semibold">Admin</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <div className="flex gap-4 border-b" style={{ borderColor: "#1a1f3a" }}>
          <button
            onClick={() => setActiveTab("upload")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeTab === "upload" ? "#14c7a3" : "transparent",
              color: activeTab === "upload" ? "#14c7a3" : "#7a8dc8",
            }}
          >
            <span className="font-semibold">Upload Papers</span>
          </button>
          <button
            onClick={() => setActiveTab("manage")}
            className="pb-4 px-2 border-b-2 transition-all"
            style={{
              borderColor: activeTab === "manage" ? "#14c7a3" : "transparent",
              color: activeTab === "manage" ? "#14c7a3" : "#7a8dc8",
            }}
          >
            <span className="font-semibold">Manage Exams</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === "upload" && <FileUploadSection />}
        {activeTab === "manage" && <ExamManagement />}
      </div>
    </div>
  )
}
