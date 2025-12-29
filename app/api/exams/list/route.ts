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

    const { searchParams } = new URL(request.url)
    const examTypeId = searchParams.get("examTypeId")
    const year = searchParams.get("year")
    const subjectId = searchParams.get("subjectId")

    const filter: any = {}
    if (examTypeId) filter.examTypeId = examTypeId
    if (year) filter.year = Number.parseInt(year)
    if (subjectId) filter.subjectId = subjectId

    const exams = await ExamPaper.find(filter).limit(50)

    return NextResponse.json({ success: true, exams })
  } catch (error) {
    console.error("[v0] List exams error:", error)
    return NextResponse.json({ error: "Failed to fetch exams" }, { status: 500 })
  }
}
