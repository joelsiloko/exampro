import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import Favorite from "@/lib/models/Favorite"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { questionId } = await request.json()

    if (!questionId) {
      return NextResponse.json({ error: "Missing questionId" }, { status: 400 })
    }

    await connectDB()

    const existing = await Favorite.findOne({ userId: user.userId, questionId })

    if (existing) {
      await Favorite.deleteOne({ _id: existing._id })
      return NextResponse.json({ success: true, isFavorited: false })
    } else {
      const favorite = new Favorite({
        userId: user.userId,
        questionId,
      })
      await favorite.save()
      return NextResponse.json({ success: true, isFavorited: true })
    }
  } catch (error) {
    console.error("[v0] Toggle favorite error:", error)
    return NextResponse.json({ error: "Failed to toggle favorite" }, { status: 500 })
  }
}
