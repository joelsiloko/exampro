"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface ExamType {
  _id: string
  code: string
  name: string
}

interface Subject {
  _id: string
  name: string
}

interface Exam {
  _id: string
  year: number
  totalQuestions: number
  examTypeId: ExamType
  subjectId: Subject
}

interface ExamBrowserProps {
  userId: string
}

export default function ExamBrowser({ userId }: ExamBrowserProps) {
  const router = useRouter()
  const [selectedExamType, setSelectedExamType] = useState<string | null>(null)
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [availableYears, setAvailableYears] = useState<number[]>([])
  const [exams, setExams] = useState<Exam[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const examTypes = [
    { id: "JAMB", name: "JAMB" },
    { id: "WAEC", name: "WAEC" },
    { id: "NECO", name: "NECO" },
  ]

  useEffect(() => {
    if (selectedExamType) {
      fetchAvailableYears()
    }
  }, [selectedExamType])

  useEffect(() => {
    if (selectedExamType && selectedYear) {
      fetchExams()
    }
  }, [selectedExamType, selectedYear])

  const fetchAvailableYears = async () => {
    try {
      setIsLoading(true)
      const res = await fetch(`/api/exams/available-years?examTypeId=${selectedExamType}`)
      const years = await res.json()
      setAvailableYears(years.sort((a: number, b: number) => b - a))
    } catch (error) {
      console.error("[v0] Error fetching years:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchExams = async () => {
    try {
      setIsLoading(true)
      const res = await fetch(`/api/exams/list?examTypeId=${selectedExamType}&year=${selectedYear}`)
      const data = await res.json()
      setExams(data.exams || [])
    } catch (error) {
      console.error("[v0] Error fetching exams:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRandomPaper = async () => {
    try {
      setIsLoading(true)
      const res = await fetch("/api/exams/random")
      const exam = await res.json()
      if (exam._id) {
        router.push(`/exam/${exam._id}`)
      }
    } catch (error) {
      console.error("[v0] Error fetching random paper:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-12">
      {/* Exam Type Selection */}
      <div>
        <h2 className="text-2xl font-bold mb-6 text-foreground">Select Exam Type</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {examTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => {
                setSelectedExamType(type.id)
                setSelectedYear(null)
                setSelectedSubject(null)
                setExams([])
              }}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                selectedExamType === type.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
            >
              <h3 className="text-xl font-bold text-foreground">{type.name}</h3>
              {selectedExamType === type.id && <p className="text-primary text-sm mt-1">Selected</p>}
            </button>
          ))}
        </div>
      </div>

      {/* Year Selection */}
      {selectedExamType && (
        <div>
          <h2 className="text-2xl font-bold mb-6 text-foreground">Select Year</h2>
          {isLoading && availableYears.length === 0 ? (
            <p className="text-muted-foreground">Loading available years...</p>
          ) : availableYears.length === 0 ? (
            <p className="text-muted-foreground">No exams available for this type yet</p>
          ) : (
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {availableYears.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`p-4 rounded-lg border transition-all text-center font-semibold ${
                    selectedYear === year
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:border-primary"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Subjects */}
      {selectedExamType && selectedYear && (
        <div>
          <h2 className="text-2xl font-bold mb-6 text-foreground">Available Subjects</h2>
          {isLoading && exams.length === 0 ? (
            <p className="text-muted-foreground">Loading subjects...</p>
          ) : exams.length === 0 ? (
            <p className="text-muted-foreground">No exams available for selected year</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {exams.map((exam) => (
                <button
                  key={exam._id}
                  onClick={() => router.push(`/exam/${exam._id}`)}
                  className="p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition text-left"
                >
                  <h4 className="font-semibold text-foreground">{exam.subjectId?.name || "Unknown Subject"}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{exam.totalQuestions} questions</p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Random Paper */}
      <div className="p-8 rounded-lg bg-primary/5 border border-primary">
        <h3 className="text-xl font-bold text-foreground mb-2">Feeling Lucky?</h3>
        <p className="text-muted-foreground mb-4">Test yourself with a random exam paper</p>
        <button
          onClick={handleRandomPaper}
          disabled={isLoading}
          className="px-6 py-2 rounded-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          {isLoading ? "Loading..." : "Try Random Paper"}
        </button>
      </div>
    </div>
  )
}
