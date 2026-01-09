import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import User from "@/lib/models/User"
import ExamPaper from "@/lib/models/ExamPaper"
import ExamAttempt from "@/lib/models/ExamAttempt"

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const totalUsers = await User.countDocuments({ role: "student" })
    const premiumUsers = await User.countDocuments({
      role: "student",
      isPremium: true,
    })
    const totalExams = await ExamPaper.countDocuments()
    const totalAttempts = await ExamAttempt.countDocuments()

    const recentSignups = await User.find({ role: "student" })
      .sort({ createdAt: -1 })
      .limit(10)
      .select("email createdAt")

    const avgScore = await ExamAttempt.aggregate([
      {
        $group: {
          _id: null,
          averageScore: { $avg: "$scorePercentage" },
        },
      },
    ])

    return NextResponse.json({
      totalUsers,
      premiumUsers,
      freeUsers: totalUsers - premiumUsers,
      totalExams,
      totalAttempts,
      averageScore: avgScore[0]?.averageScore || 0,
      recentSignups,
    })
  } catch (error) {
    console.error("[v0] Analytics error:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
