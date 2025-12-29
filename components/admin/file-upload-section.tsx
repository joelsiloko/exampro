"use client"

import type React from "react"

import { useState } from "react"

export default function FileUploadSection() {
  const [dragActive, setDragActive] = useState(false)
  const [examType, setExamType] = useState("")
  const [year, setYear] = useState("")
  const [subject, setSubject] = useState("")

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      console.log("[v0] File dropped:", e.dataTransfer.files[0])
    }
  }

  return (
    <div className="grid grid-cols-3 gap-8">
      {/* Form Section */}
      <div className="col-span-2">
        <div className="p-8 rounded-xl" style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "#ffffff" }}>
            Upload Exam Paper
          </h2>

          {/* Form Fields */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "#7a8dc8" }}>
                Exam Type
              </label>
              <select
                value={examType}
                onChange={(e) => setExamType(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border transition-colors"
                style={{
                  backgroundColor: "#1a1f3a",
                  borderColor: "#2a3050",
                  color: "#ffffff",
                }}
              >
                <option value="">Select exam type</option>
                <option value="jamb">JAMB</option>
                <option value="waec">WAEC</option>
                <option value="neco">NECO</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "#7a8dc8" }}>
                Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border transition-colors"
                style={{
                  backgroundColor: "#1a1f3a",
                  borderColor: "#2a3050",
                  color: "#ffffff",
                }}
              >
                <option value="">Select subject</option>
                <option value="english">English</option>
                <option value="mathematics">Mathematics</option>
                <option value="physics">Physics</option>
                <option value="chemistry">Chemistry</option>
                <option value="biology">Biology</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "#7a8dc8" }}>
                Year
              </label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="e.g., 2024"
                className="w-full px-4 py-3 rounded-lg border transition-colors"
                style={{
                  backgroundColor: "#1a1f3a",
                  borderColor: "#2a3050",
                  color: "#ffffff",
                }}
              />
            </div>

            <button
              className="w-full py-3 rounded-lg font-semibold transition-all mt-8"
              style={{
                backgroundColor: "#14c7a3",
                color: "#0a0e27",
              }}
            >
              Continue
            </button>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="p-6 rounded-xl" style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}>
        <h3 className="text-lg font-bold mb-4" style={{ color: "#ffffff" }}>
          File Format
        </h3>
        <div className="space-y-3" style={{ color: "#7a8dc8", fontSize: "0.9rem" }}>
          <p>
            <span className="font-semibold" style={{ color: "#14c7a3" }}>
              Supported:
            </span>{" "}
            PDF, Word (.docx)
          </p>
          <p>
            <span className="font-semibold" style={{ color: "#14c7a3" }}>
              File Size:
            </span>{" "}
            Max 50MB
          </p>
          <p>
            <span className="font-semibold" style={{ color: "#14c7a3" }}>
              Format:
            </span>{" "}
            Questions with A-D or A-E options
          </p>
        </div>
      </div>

      {/* Drag & Drop Area */}
      <div className="col-span-3">
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className="relative p-12 rounded-xl border-2 border-dashed transition-all cursor-pointer"
          style={{
            borderColor: dragActive ? "#14c7a3" : "#2a3050",
            backgroundColor: dragActive ? "rgba(20, 199, 163, 0.05)" : "#0f1229",
          }}
        >
          <div className="text-center">
            <div className="mb-4">
              <svg
                className="mx-auto h-12 w-12"
                style={{ color: "#14c7a3" }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-1" style={{ color: "#ffffff" }}>
              Drag your exam paper here
            </h3>
            <p style={{ color: "#7a8dc8" }}>or click to select from your computer</p>
          </div>
          <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
        </div>
      </div>
    </div>
  )
}
