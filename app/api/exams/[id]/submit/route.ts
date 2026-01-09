import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import ExamAttempt from "@/lib/models/ExamAttempt"
import Question from "@/lib/models/Question"

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "student") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()
    const { answers, duration, mode } = body

    await connectDB()

    const questions = await Question.find({ examPaperId: id })

    let correctCount = 0
    const detailedAnswers = questions.map((q) => {
      const userAnswer = answers.find((a: any) => a.questionNumber === q.questionNumber)
      const isCorrect = userAnswer?.answer === q.correctAnswer

      if (isCorrect) {
        correctCount++
      }

      return {
        questionNumber: q.questionNumber,
        text: q.text,
        userAnswer: userAnswer?.answer || null,
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation,
        options: q.options,
      }
    })

    const scorePercentage = Math.round((correctCount / questions.length) * 100)

    const attempt = new ExamAttempt({
      userId: user.userId,
      examPaperId: id,
      answers: detailedAnswers,
      scorePercentage,
      duration,
      mode,
      correctCount,
      totalQuestions: questions.length,
    })

    await attempt.save()

    return NextResponse.json({
      success: true,
      attemptId: attempt._id,
      scorePercentage,
      correctCount,
      totalQuestions: questions.length,
      detailedAnswers,
    })
  } catch (error) {
    console.error("[v0] Submit exam error:", error)
    return NextResponse.json({ error: "Failed to submit exam" }, { status: 500 })
  }
}
