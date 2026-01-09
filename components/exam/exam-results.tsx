"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface ExamResultsProps {
  examPaperId: string
  attemptId: string
  userId: string
  isPremium: boolean
}

interface Answer {
  questionNumber: number
  userAnswer: string | null
  correctAnswer: string
  isCorrect: boolean
  text?: string
  options?: string[]
  explanation?: string
}

interface AttemptData {
  _id: string
  scorePercentage: number
  correctCount: number
  totalQuestions: number
  duration: number
  mode: "timed" | "practice"
  answers: Answer[]
  createdAt: string
}

export default function ExamResults({ examPaperId, attemptId, userId, isPremium }: ExamResultsProps) {
  const router = useRouter()
  const [attempt, setAttempt] = useState<AttemptData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    const fetchAttempt = async () => {
      try {
        const res = await fetch(`/api/exams/${examPaperId}/attempts/${attemptId}`)
        if (!res.ok) throw new Error("Failed to fetch")
        const data = await res.json()
        setAttempt(data)
      } catch (error) {
        console.error("[v0] Fetch attempt error:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (attemptId) {
      fetchAttempt()
    }
  }, [examPaperId, attemptId])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading results...</p>
      </div>
    )
  }

  if (!attempt) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Results Not Found</h1>
          <Link href="/student">
            <button className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
              Back to Dashboard
            </button>
          </Link>
        </div>
      </div>
    )
  }

  const minutes = Math.floor(attempt.duration / 60)
  const seconds = attempt.duration % 60

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-white">
        <div className="max-w-3xl mx-auto px-6 py-12 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-2">Exam Complete!</h1>
          <p className="text-muted-foreground">Review your performance below</p>
        </div>
      </div>

      {/* Score Card */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-card rounded-lg border border-border p-8 mb-8">
          <div className="text-center mb-8">
            <div className="text-6xl font-bold text-primary mb-2">{attempt.scorePercentage.toFixed(1)}%</div>
            <p className="text-2xl font-semibold text-foreground">
              {attempt.correctCount} / {attempt.totalQuestions} Correct
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              {attempt.mode === "timed" ? "Timed Exam" : "Practice Mode"}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
            <div className="text-center pt-6">
              <p className="text-sm text-muted-foreground mb-2">Time Taken</p>
              <p className="text-2xl font-bold text-primary">
                {minutes}:{String(seconds).padStart(2, "0")}
              </p>
            </div>
            <div className="text-center pt-6">
              <p className="text-sm text-muted-foreground mb-2">Correct Answers</p>
              <p className="text-2xl font-bold text-primary">{attempt.correctCount}</p>
            </div>
            <div className="text-center pt-6">
              <p className="text-sm text-muted-foreground mb-2">Wrong Answers</p>
              <p className="text-2xl font-bold text-destructive">{attempt.totalQuestions - attempt.correctCount}</p>
            </div>
          </div>
        </div>

        {/* Review Section */}
        {isPremium && (
          <div className="space-y-6">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-full py-3 rounded-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {showDetails ? "Hide Answer Review" : "Review All Answers"}
            </button>

            {showDetails && (
              <div className="space-y-4">
                {attempt.answers.map((answer, idx) => (
                  <div
                    key={idx}
                    className={`p-6 rounded-lg border-2 ${
                      answer.isCorrect ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                          answer.isCorrect ? "bg-green-500" : "bg-red-500"
                        }`}
                      >
                        {answer.isCorrect ? "✓" : "✗"}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground mb-3">Q{answer.questionNumber}</p>
                        <p className="text-sm text-foreground mb-4">
                          Your answer: <span className="font-semibold">{answer.userAnswer || "Not answered"}</span>
                        </p>
                        {!answer.isCorrect && (
                          <p className="text-sm text-foreground mb-4">
                            Correct answer: <span className="font-semibold text-green-600">{answer.correctAnswer}</span>
                          </p>
                        )}
                        {answer.explanation && (
                          <div className="mt-4 p-3 bg-blue-50 rounded text-sm text-foreground">
                            <p className="font-semibold mb-1">Explanation:</p>
                            <p>{answer.explanation}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!isPremium && (
          <div className="p-6 rounded-lg border-2 border-primary bg-primary/5 mb-8">
            <p className="text-muted-foreground text-sm mb-3">
              Upgrade to Premium to view detailed answers and explanations
            </p>
            <button className="w-full py-2 rounded-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90">
              Unlock Premium
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-4">
          <Link href="/student">
            <button className="w-full py-3 rounded-lg font-semibold border border-border text-foreground hover:bg-secondary">
              Back to Dashboard
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
