"use client"

import { useEffect, useState } from "react"
import ExamTimer from "./exam-timer"
import QuestionArea from "./question-area"
import ProgressIndicator from "./progress-indicator"

interface ExamInterfaceProps {
  examPaperId: string
  userId: string
}

interface Question {
  id: string
  number: number
  text: string
  options: string[]
}

export default function ExamInterface({ examPaperId, userId }: ExamInterfaceProps) {
  const [examStarted, setExamStarted] = useState(false)
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [timeRemaining, setTimeRemaining] = useState(3600)
  const [timedMode, setTimedMode] = useState(true)

  const currentQuestion = questions[currentQuestionIndex]
  const totalQuestions = questions.length
  const answeredCount = Object.keys(answers).length

  useEffect(() => {
    // Fetch questions for this exam paper
    const fetchQuestions = async () => {
      try {
        const response = await fetch(`/api/exams/${examPaperId}/questions`)
        const data = await response.json()
        if (data.success) {
          setQuestions(data.questions)
        }
      } catch (error) {
        console.error("[v0] Fetch questions error:", error)
      }
    }

    if (examStarted) {
      fetchQuestions()
    }
  }, [examStarted, examPaperId])

  if (!examStarted) {
    return (
      <ExamStartModal
        onStart={(timed) => {
          setTimedMode(timed)
          setExamStarted(true)
        }}
      />
    )
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#0a0e27" }}>
      {/* Sidebar - Progress */}
      <div className="w-64 border-r p-6 overflow-y-auto" style={{ backgroundColor: "#0f1229", borderColor: "#1a1f3a" }}>
        <h2 className="font-bold mb-4" style={{ color: "#ffffff" }}>
          Progress
        </h2>
        <ProgressIndicator
          totalQuestions={totalQuestions}
          answeredCount={answeredCount}
          currentIndex={currentQuestionIndex}
        />

        <div className="mt-8 pt-6 border-t" style={{ borderColor: "#1a1f3a" }}>
          <p className="text-sm mb-3" style={{ color: "#7a8dc8" }}>
            Answered: <span style={{ color: "#14c7a3" }}>{answeredCount}</span> / {totalQuestions}
          </p>
          <p className="text-sm mb-4" style={{ color: "#7a8dc8" }}>
            Unanswered: <span style={{ color: "#f59e0b" }}>{totalQuestions - answeredCount}</span>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Timer Header */}
        <div
          className="border-b p-4 flex items-center justify-between"
          style={{ borderColor: "#1a1f3a", backgroundColor: "#0f1229" }}
        >
          <div>
            <h1 className="font-bold" style={{ color: "#ffffff" }}>
              Question {currentQuestionIndex + 1}
            </h1>
          </div>
          {timedMode && <ExamTimer timeRemaining={timeRemaining} onTimeChange={setTimeRemaining} />}
        </div>

        {/* Question Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {currentQuestion && (
            <QuestionArea
              question={currentQuestion}
              selectedAnswer={answers[currentQuestion.number] || ""}
              onAnswerSelect={(option) => {
                setAnswers({
                  ...answers,
                  [currentQuestion.number]: option,
                })
              }}
            />
          )}
        </div>

        {/* Navigation Footer */}
        <div
          className="border-t p-6 flex items-center justify-between"
          style={{ borderColor: "#1a1f3a", backgroundColor: "#0f1229" }}
        >
          <button
            onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
            disabled={currentQuestionIndex === 0}
            className="px-6 py-2 rounded-lg font-semibold disabled:opacity-50"
            style={{
              backgroundColor: "#1a1f3a",
              color: "#7a8dc8",
            }}
          >
            Previous
          </button>

          <div style={{ color: "#7a8dc8" }}>
            {currentQuestionIndex + 1} / {totalQuestions}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setCurrentQuestionIndex(Math.min(totalQuestions - 1, currentQuestionIndex + 1))}
              disabled={currentQuestionIndex === totalQuestions - 1}
              className="px-6 py-2 rounded-lg font-semibold disabled:opacity-50"
              style={{
                backgroundColor: "#1a1f3a",
                color: "#7a8dc8",
              }}
            >
              Next
            </button>

            {currentQuestionIndex === totalQuestions - 1 && (
              <button
                className="px-6 py-2 rounded-lg font-semibold"
                style={{
                  backgroundColor: "#14c7a3",
                  color: "#0a0e27",
                }}
              >
                Submit Exam
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

interface ExamStartModalProps {
  onStart: (timedMode: boolean) => void
}

function ExamStartModal({ onStart }: ExamStartModalProps) {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#0a0e27" }}>
      <div
        className="max-w-md w-full mx-4 p-8 rounded-xl"
        style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}
      >
        <h2 className="text-2xl font-bold mb-4" style={{ color: "#ffffff" }}>
          Start Exam
        </h2>
        <p className="mb-8" style={{ color: "#7a8dc8" }}>
          Choose your exam mode to begin
        </p>

        <div className="space-y-4">
          <button
            onClick={() => onStart(true)}
            className="w-full p-6 rounded-lg border-2 transition-all text-left"
            style={{
              backgroundColor: "#0f1229",
              borderColor: "#14c7a3",
              color: "#ffffff",
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold">Timed Exam</h3>
              <span style={{ color: "#14c7a3" }}>60 min</span>
            </div>
            <p style={{ color: "#7a8dc8" }} className="text-sm">
              Simulate real exam with timer
            </p>
          </button>

          <button
            onClick={() => onStart(false)}
            className="w-full p-6 rounded-lg border-2 transition-all text-left"
            style={{
              backgroundColor: "#0f1229",
              borderColor: "#1a1f3a",
              color: "#ffffff",
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold">Practice Mode</h3>
              <span style={{ color: "#7a8dc8" }}>No timer</span>
            </div>
            <p style={{ color: "#7a8dc8" }} className="text-sm">
              Learn at your own pace
            </p>
          </button>
        </div>
      </div>
    </div>
  )
}
