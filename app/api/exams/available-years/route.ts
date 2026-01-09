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

    const papers = await ExamPaper.find({ examTypeId }).distinct("year").sort({ year: -1 })

    return NextResponse.json(papers)
  } catch (error) {
    console.error("[v0] Get years error:", error)
    return NextResponse.json({ error: "Failed to fetch years" }, { status: 500 })
  }
}
