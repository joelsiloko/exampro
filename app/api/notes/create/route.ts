import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import Note from "@/lib/models/Note"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { questionId, content } = await request.json()

    if (!questionId || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    await connectDB()

    const note = new Note({
      userId: user.userId,
      questionId,
      content,
    })

    await note.save()

    return NextResponse.json({
      success: true,
      noteId: note._id,
    })
  } catch (error) {
    console.error("[v0] Create note error:", error)
    return NextResponse.json({ error: "Failed to create note" }, { status: 500 })
  }
}
