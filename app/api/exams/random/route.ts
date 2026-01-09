import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import ExamPaper from "@/lib/models/ExamPaper"

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const count = await ExamPaper.countDocuments()
    const random = Math.floor(Math.random() * count)
    const randomExam = await ExamPaper.findOne().skip(random).populate("examTypeId subjectId")

    if (!randomExam) {
      return NextResponse.json({ error: "No exams available" }, { status: 404 })
    }

    return NextResponse.json(randomExam)
  } catch (error) {
    console.error("[v0] Random exam error:", error)
    return NextResponse.json({ error: "Failed to fetch random exam" }, { status: 500 })
  }
}
