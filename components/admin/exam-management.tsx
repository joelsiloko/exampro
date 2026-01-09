"use client"

import { useState, useEffect } from "react"

interface Question {
  _id: string
  questionNumber: number
  text: string
  options: string[]
  correctAnswer: string
  explanation?: string
}

interface Exam {
  _id: string
  year: number
  subject: string
  totalQuestions: number
}

export default function ExamManagement() {
  const [exams, setExams] = useState<Exam[]>([])
  const [selectedExam, setSelectedExam] = useState<string | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Fetch exams
    const fetchExams = async () => {
      try {
        const res = await fetch("/api/exams/list")
        const data = await res.json()
        setExams(data)
      } catch (error) {
        console.error("[v0] Error fetching exams:", error)
      }
    }

    fetchExams()
  }, [])

  const handleSelectExam = async (examId: string) => {
    setSelectedExam(examId)
    setIsLoading(true)

    try {
      const res = await fetch(`/api/admin/exams/${examId}/questions`)
      const data = await res.json()
      setQuestions(data)
    } catch (error) {
      console.error("[v0] Error fetching questions:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveQuestion = async (question: Question) => {
    try {
      const res = await fetch(`/api/admin/exams/${selectedExam}/questions`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(question),
      })

      if (res.ok) {
        setQuestions(questions.map((q) => (q._id === question._id ? question : q)))
        setEditingQuestion(null)
      }
    } catch (error) {
      console.error("[v0] Error saving question:", error)
    }
  }

  if (!selectedExam) {
    return (
      <div className="bg-card rounded-lg border border-border p-8">
        <h2 className="text-2xl font-bold mb-6 text-foreground">Manage Exams</h2>

        {exams.length === 0 ? (
          <p className="text-muted-foreground">No exams uploaded yet</p>
        ) : (
          <div className="grid gap-4">
            {exams.map((exam) => (
              <button
                key={exam._id}
                onClick={() => handleSelectExam(exam._id)}
                className="p-4 rounded-lg border border-border hover:bg-secondary transition text-left"
              >
                <h3 className="font-semibold text-foreground">{exam.subject}</h3>
                <p className="text-sm text-muted-foreground">
                  {exam.year} • {exam.totalQuestions} questions
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      <button
        onClick={() => setSelectedExam(null)}
        className="mb-6 px-4 py-2 rounded-lg border border-border text-primary hover:bg-secondary"
      >
        ← Back to Exams
      </button>

      <div className="bg-card rounded-lg border border-border p-8">
        <h2 className="text-2xl font-bold mb-6 text-foreground">Edit Questions</h2>

        {isLoading ? (
          <p className="text-muted-foreground">Loading questions...</p>
        ) : editingQuestion ? (
          <QuestionEditor
            question={editingQuestion}
            onSave={(q) => handleSaveQuestion(q)}
            onCancel={() => setEditingQuestion(null)}
          />
        ) : (
          <div className="space-y-4">
            {questions.map((question) => (
              <div key={question._id} className="p-4 border border-border rounded-lg hover:bg-secondary transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">
                      Q{question.questionNumber}: {question.text}
                    </h4>
                    <div className="mt-2 space-y-1">
                      {question.options.map((opt, i) => (
                        <p
                          key={i}
                          className={`text-sm ${opt === question.correctAnswer ? "text-green-600 font-semibold" : "text-muted-foreground"}`}
                        >
                          {opt}
                        </p>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setEditingQuestion(question)}
                    className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function QuestionEditor({
  question,
  onSave,
  onCancel,
}: {
  question: Question
  onSave: (q: Question) => void
  onCancel: () => void
}) {
  const [text, setText] = useState(question.text)
  const [options, setOptions] = useState(question.options)
  const [correctAnswer, setCorrectAnswer] = useState(question.correctAnswer)
  const [explanation, setExplanation] = useState(question.explanation || "")

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold mb-2 text-foreground">Question</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground"
          rows={3}
        />
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-semibold text-foreground">Options</label>
        {options.map((opt, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              value={opt}
              onChange={(e) => {
                const newOpts = [...options]
                newOpts[i] = e.target.value
                setOptions(newOpts)
              }}
              className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground"
            />
            <select
              value={correctAnswer === opt ? "correct" : ""}
              onChange={(e) => {
                if (e.target.value === "correct") {
                  setCorrectAnswer(opt)
                }
              }}
              className="px-3 py-2 rounded-lg border border-border bg-background text-foreground"
            >
              <option value="">—</option>
              <option value="correct">Correct</option>
            </select>
          </div>
        ))}
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2 text-foreground">Explanation</label>
        <textarea
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground"
          rows={2}
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => onSave({ ...question, text, options, correctAnswer, explanation })}
          className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Save
        </button>
        <button
          onClick={onCancel}
          className="px-6 py-2 rounded-lg border border-border text-foreground hover:bg-secondary"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
