import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import Question from "@/lib/models/Question"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params

    await connectDB()

    const questions = await Question.find({ examPaperId: id }).sort({ questionNumber: 1 })

    return NextResponse.json({
      success: true,
      questions: questions.map((q) => ({
        id: q._id,
        number: q.questionNumber,
        text: q.text,
        options: q.options,
      })),
    })
  } catch (error) {
    console.error("[v0] Get questions error:", error)
    return NextResponse.json({ error: "Failed to fetch questions" }, { status: 500 })
  }
}
