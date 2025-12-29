"use client"

import { useState } from "react"

interface ExamBrowserProps {
  userId: string
}

export default function ExamBrowser({ userId }: ExamBrowserProps) {
  const [selectedExamType, setSelectedExamType] = useState<string | null>(null)
  const [selectedYear, setSelectedYear] = useState<number | null>(null)

  const examTypes = [
    { id: "jamb", name: "JAMB", color: "#14c7a3" },
    { id: "waec", name: "WAEC", color: "#6366f1" },
    { id: "neco", name: "NECO", color: "#f59e0b" },
  ]

  const years = [2024, 2023, 2022, 2021, 2020]

  const subjects = [
    "English Language",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "Economics",
    "Government",
    "History",
    "Literature",
    "Further Mathematics",
  ]

  return (
    <div>
      {/* Exam Type Selection */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6" style={{ color: "#ffffff" }}>
          Select Exam Type
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {examTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedExamType(type.id)}
              className="p-6 rounded-xl border-2 transition-all text-left"
              style={{
                backgroundColor: selectedExamType === type.id ? "#0f1229" : "#0f1229",
                borderColor: selectedExamType === type.id ? type.color : "#1a1f3a",
                color: "#ffffff",
              }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">{type.name}</h3>
                {selectedExamType === type.id && (
                  <div className="text-lg" style={{ color: type.color }}>
                    ✓
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Year Selection */}
      {selectedExamType && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6" style={{ color: "#ffffff" }}>
            Select Year
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {years.map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className="p-4 rounded-lg border transition-all text-center font-semibold"
                style={{
                  backgroundColor: selectedYear === year ? "#14c7a3" : "#0f1229",
                  borderColor: selectedYear === year ? "#14c7a3" : "#1a1f3a",
                  color: selectedYear === year ? "#0a0e27" : "#ffffff",
                }}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Subjects */}
      {selectedExamType && selectedYear && (
        <div>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "#ffffff" }}>
            Select Subject
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjects.map((subject) => (
              <button
                key={subject}
                className="p-4 rounded-lg border transition-all text-left group hover:border-opacity-100"
                style={{
                  backgroundColor: "#0f1229",
                  borderColor: "#1a1f3a",
                  color: "#ffffff",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{subject}</span>
                  <span style={{ color: "#14c7a3" }} className="group-hover:scale-110 transition-transform">
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Random Paper */}
      <div className="mt-12 p-8 rounded-xl" style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}>
        <h3 className="text-xl font-bold mb-2" style={{ color: "#ffffff" }}>
          Feeling Lucky?
        </h3>
        <p className="mb-4" style={{ color: "#7a8dc8" }}>
          Test yourself with a random exam paper
        </p>
        <button className="px-6 py-2 rounded-lg font-semibold" style={{ backgroundColor: "#14c7a3", color: "#0a0e27" }}>
          Try Random Paper
        </button>
      </div>
    </div>
  )
}
