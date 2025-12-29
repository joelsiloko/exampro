import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import ExamPaper from "@/lib/models/ExamPaper"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const examTypeId = formData.get("examTypeId") as string
    const subjectId = formData.get("subjectId") as string
    const year = Number.parseInt(formData.get("year") as string)

    if (!file || !examTypeId || !subjectId || !year) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // TODO: Parse PDF/Word file and extract questions
    // For now, we'll store the file reference and create a placeholder exam paper

    await connectDB()

    const examPaper = new ExamPaper({
      examTypeId,
      subjectId,
      year,
      totalQuestions: 0,
      duration: 180,
      fileUrl: `uploaded-${Date.now()}`,
    })

    await examPaper.save()

    return NextResponse.json({
      success: true,
      examPaperId: examPaper._id,
    })
  } catch (error) {
    console.error("[v0] Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
