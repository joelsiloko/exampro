"use client"

import Link from "next/link"

interface ExamResultsProps {
  examPaperId: string
  attemptId: string
  userId: string
  isPremium: boolean
}

export default function ExamResults({ examPaperId, attemptId, userId, isPremium }: ExamResultsProps) {
  const score = 75
  const totalQuestions = 100
  const percentage = (score / totalQuestions) * 100
  const timeTaken = 45

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a0e27" }}>
      {/* Header */}
      <div className="border-b" style={{ borderColor: "#1a1f3a" }}>
        <div className="max-w-2xl mx-auto px-6 py-12 text-center">
          <h1 className="text-4xl font-bold mb-4" style={{ color: "#ffffff" }}>
            Exam Complete!
          </h1>
          <p style={{ color: "#7a8dc8" }}>Review your performance below</p>
        </div>
      </div>

      {/* Score Card */}
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="p-8 rounded-xl mb-8" style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}>
          <div className="text-center mb-8">
            <div className="text-6xl font-bold mb-2" style={{ color: "#14c7a3" }}>
              {percentage.toFixed(1)}%
            </div>
            <p className="text-2xl font-semibold" style={{ color: "#ffffff" }}>
              {score} / {totalQuestions} Correct
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t" style={{ borderColor: "#1a1f3a" }}>
            <div className="text-center pt-6">
              <p style={{ color: "#7a8dc8" }} className="text-sm mb-2">
                Time Taken
              </p>
              <p className="text-2xl font-bold" style={{ color: "#14c7a3" }}>
                {timeTaken} min
              </p>
            </div>
            <div className="text-center pt-6">
              <p style={{ color: "#7a8dc8" }} className="text-sm mb-2">
                Correct Answers
              </p>
              <p className="text-2xl font-bold" style={{ color: "#14c7a3" }}>
                {score}
              </p>
            </div>
            <div className="text-center pt-6">
              <p style={{ color: "#7a8dc8" }} className="text-sm mb-2">
                Wrong Answers
              </p>
              <p className="text-2xl font-bold" style={{ color: "#ef4444" }}>
                {totalQuestions - score}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          {isPremium && (
            <button
              className="w-full py-3 rounded-lg font-semibold"
              style={{
                backgroundColor: "#14c7a3",
                color: "#0a0e27",
              }}
            >
              Review Answers
            </button>
          )}

          {!isPremium && (
            <div className="p-6 rounded-lg border-2" style={{ borderColor: "#14c7a3", backgroundColor: "#0f1229" }}>
              <p style={{ color: "#7a8dc8" }} className="text-sm mb-3">
                Upgrade to Premium to view detailed answers and explanations
              </p>
              <button
                className="w-full py-2 rounded-lg font-semibold"
                style={{
                  backgroundColor: "#14c7a3",
                  color: "#0a0e27",
                }}
              >
                Unlock Premium
              </button>
            </div>
          )}

          <Link href="/student">
            <button
              className="w-full py-3 rounded-lg font-semibold border-2"
              style={{
                borderColor: "#1a1f3a",
                backgroundColor: "#0f1229",
                color: "#7a8dc8",
              }}
            >
              Back to Dashboard
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
