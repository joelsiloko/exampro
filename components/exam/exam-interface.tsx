"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import ExamTimer from "./exam-timer"
import ProgressIndicator from "./progress-indicator"

interface ExamInterfaceProps {
  examPaperId: string
  userId: string
}

interface Question {
  _id: string
  questionNumber: number
  text: string
  options: string[]
  correctAnswer?: string
}

interface SubmitResponse {
  success: boolean
  attemptId: string
  scorePercentage: number
  correctCount: number
  totalQuestions: number
}

export default function ExamInterface({ examPaperId, userId }: ExamInterfaceProps) {
  const router = useRouter()
  const [mode, setMode] = useState<"timed" | "practice" | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [timeRemaining, setTimeRemaining] = useState(3600)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [startTime] = useState(Date.now())

  const currentQuestion = questions[currentQuestionIndex]
  const totalQuestions = questions.length
  const answeredCount = Object.values(answers).filter((a) => a).length

  useEffect(() => {
    const fetchQuestions = async () => {
      setIsLoading(true)
      try {
        const response = await fetch(`/api/exams/${examPaperId}/questions`)
        const data = await response.json()
        setQuestions(data)
      } catch (error) {
        console.error("[v0] Fetch questions error:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (mode) {
      fetchQuestions()
    }
  }, [mode, examPaperId])

  useEffect(() => {
    if (timeRemaining === 0 && mode === "timed") {
      handleSubmit()
    }
  }, [timeRemaining, mode])

  const handleSubmit = async () => {
    if (isSubmitting) return

    setIsSubmitting(true)
    try {
      const duration = Math.floor((Date.now() - startTime) / 1000)
      const submitAnswers = questions.map((q) => ({
        questionNumber: q.questionNumber,
        answer: answers[q.questionNumber] || null,
      }))

      const response = await fetch(`/api/exams/${examPaperId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: submitAnswers,
          duration,
          mode,
        }),
      })

      if (!response.ok) throw new Error("Failed to submit")

      const result: SubmitResponse = await response.json()
      router.push(`/exam/${examPaperId}/results?attemptId=${result.attemptId}`)
    } catch (error) {
      console.error("[v0] Submit error:", error)
      setIsSubmitting(false)
    }
  }

  if (!mode) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-card rounded-lg border border-border p-8">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Choose Exam Mode</h2>
          <p className="mb-8 text-muted-foreground">Select how you want to take this exam</p>

          <div className="space-y-4">
            <button
              onClick={() => setMode("timed")}
              className="w-full p-6 rounded-lg border-2 border-primary hover:bg-primary/5 transition text-left"
            >
              <h3 className="font-bold text-foreground mb-1">Timed Exam</h3>
              <p className="text-sm text-muted-foreground">Simulate real exam conditions with 60 minute timer</p>
            </button>

            <button
              onClick={() => setMode("practice")}
              className="w-full p-6 rounded-lg border-2 border-border hover:border-primary hover:bg-primary/5 transition text-left"
            >
              <h3 className="font-bold text-foreground mb-1">Practice Mode</h3>
              <p className="text-sm text-muted-foreground">No timer, learn at your own pace</p>
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading exam questions...</p>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">No questions found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-border bg-card p-6 overflow-y-auto">
        <h2 className="font-bold mb-4 text-foreground">Progress</h2>
        <ProgressIndicator
          totalQuestions={totalQuestions}
          answeredCount={answeredCount}
          currentIndex={currentQuestionIndex}
        />

        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-sm mb-2 text-foreground">
            Answered: <span className="text-primary font-semibold">{answeredCount}</span> / {totalQuestions}
          </p>
          <p className="text-sm text-muted-foreground">
            Unanswered: <span className="font-semibold">{totalQuestions - answeredCount}</span>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-white p-6 flex items-center justify-between">
          <div>
            <h1 className="font-bold text-foreground">Question {currentQuestionIndex + 1}</h1>
          </div>
          {mode === "timed" && <ExamTimer timeRemaining={timeRemaining} onTimeChange={setTimeRemaining} />}
        </div>

        {/* Question */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-2xl">
            <h2 className="text-xl font-semibold mb-6 text-foreground">{currentQuestion.text}</h2>

            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() =>
                    setAnswers({
                      ...answers,
                      [currentQuestion.questionNumber]: option,
                    })
                  }
                  className={`w-full p-4 rounded-lg border-2 transition text-left font-medium ${
                    answers[currentQuestion.questionNumber] === option
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border hover:border-primary text-foreground hover:bg-secondary"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border bg-white p-6 flex items-center justify-between">
          <button
            onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
            disabled={currentQuestionIndex === 0}
            className="px-6 py-2 rounded-lg border border-border text-foreground hover:bg-secondary disabled:opacity-50"
          >
            Previous
          </button>

          <div className="text-sm text-muted-foreground">
            {currentQuestionIndex + 1} / {totalQuestions}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setCurrentQuestionIndex(Math.min(totalQuestions - 1, currentQuestionIndex + 1))}
              disabled={currentQuestionIndex === totalQuestions - 1}
              className="px-6 py-2 rounded-lg border border-border text-foreground hover:bg-secondary disabled:opacity-50"
            >
              Next
            </button>

            {currentQuestionIndex === totalQuestions - 1 && (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 font-semibold"
              >
                {isSubmitting ? "Submitting..." : "Submit Exam"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
