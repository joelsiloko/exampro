import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import Note from "@/lib/models/Note"

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const questionId = searchParams.get("questionId")

    await connectDB()

    const filter: any = { userId: user.userId }
    if (questionId) filter.questionId = questionId

    const notes = await Note.find(filter).sort({ createdAt: -1 })

    return NextResponse.json({
      success: true,
      notes: notes.map((n) => ({
        id: n._id,
        content: n.content,
        createdAt: n.createdAt,
      })),
    })
  } catch (error) {
    console.error("[v0] List notes error:", error)
    return NextResponse.json({ error: "Failed to fetch notes" }, { status: 500 })
  }
}
