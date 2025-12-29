import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import ExamAttempt from "@/lib/models/ExamAttempt"
import Question from "@/lib/models/Question"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { examPaperId, answers, timeTaken } = await request.json()

    await connectDB()

    // Calculate score
    const questions = await Question.find({ examPaperId })
    let score = 0

    for (const question of questions) {
      if (answers[question.questionNumber.toString()] === question.correctAnswer) {
        score++
      }
    }

    const examAttempt = new ExamAttempt({
      userId: user.userId,
      examPaperId,
      answers: new Map(Object.entries(answers)),
      score,
      totalQuestions: questions.length,
      timeTaken,
      completed: true,
    })

    await examAttempt.save()

    return NextResponse.json({
      success: true,
      attemptId: examAttempt._id,
      score,
      totalQuestions: questions.length,
    })
  } catch (error) {
    console.error("[v0] Submit exam error:", error)
    return NextResponse.json({ error: "Failed to submit exam" }, { status: 500 })
  }
}
