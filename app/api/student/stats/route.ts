import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import ExamAttempt from "@/lib/models/ExamAttempt"

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "student") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const attempts = await ExamAttempt.find({ userId: user.userId })

    const totalExams = attempts.length
    const averageScore =
      totalExams > 0 ? Math.round(attempts.reduce((sum, a) => sum + a.scorePercentage, 0) / totalExams) : 0
    const accuracyRate =
      totalExams > 0 ? Math.round(attempts.reduce((sum, a) => sum + a.scorePercentage, 0) / totalExams) : 0

    return NextResponse.json({
      totalExams,
      averageScore,
      accuracyRate,
      recentAttempts: attempts.slice(-5).reverse(),
    })
  } catch (error) {
    console.error("[v0] Stats error:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
