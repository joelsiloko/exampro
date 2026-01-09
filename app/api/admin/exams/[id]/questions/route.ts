import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import Question from "@/lib/models/Question"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    await connectDB()

    const questions = await Question.find({ examPaperId: id }).sort({
      questionNumber: 1,
    })

    return NextResponse.json(questions)
  } catch (error) {
    console.error("[v0] Fetch questions error:", error)
    return NextResponse.json({ error: "Failed to fetch questions" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()

    await connectDB()

    const question = await Question.findByIdAndUpdate(id, body, {
      new: true,
    })

    return NextResponse.json(question)
  } catch (error) {
    console.error("[v0] Update question error:", error)
    return NextResponse.json({ error: "Failed to update question" }, { status: 500 })
  }
}
