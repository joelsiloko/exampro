import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import ExamAttempt from "@/lib/models/ExamAttempt"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string; attemptId: string }> }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { attemptId } = await params
    await connectDB()

    const attempt = await ExamAttempt.findById(attemptId).populate("examPaperId")

    if (!attempt || attempt.userId.toString() !== user.userId) {
      return NextResponse.json({ error: "Attempt not found" }, { status: 404 })
    }

    return NextResponse.json(attempt)
  } catch (error) {
    console.error("[v0] Fetch attempt error:", error)
    return NextResponse.json({ error: "Failed to fetch attempt" }, { status: 500 })
  }
}
