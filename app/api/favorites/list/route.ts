import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import Favorite from "@/lib/models/Favorite"

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const favorites = await Favorite.find({ userId: user.userId })

    return NextResponse.json({
      success: true,
      favoriteIds: favorites.map((f) => f.questionId.toString()),
    })
  } catch (error) {
    console.error("[v0] List favorites error:", error)
    return NextResponse.json({ error: "Failed to fetch favorites" }, { status: 500 })
  }
}
