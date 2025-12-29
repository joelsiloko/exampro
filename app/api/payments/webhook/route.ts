import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/db"
import User from "@/lib/models/User"
import Subscription from "@/lib/models/Subscription"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Verify webhook signature
    const signature = request.headers.get("x-korapay-signature")
    if (!signature || !verifySignature(body, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
    }

    await connectDB()

    const { event, data } = body

    if (event === "charge.success") {
      const merchantRef = data.merchant_ref
      const [userId] = merchantRef.split("-")

      const user = await User.findById(userId)
      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 })
      }

      // Create or update subscription
      const plan = data.description.includes("Monthly") ? "monthly" : "yearly"
      const endDate = new Date()
      endDate.setMonth(endDate.getMonth() + (plan === "monthly" ? 1 : 12))

      const subscription = new Subscription({
        userId,
        plan,
        status: "active",
        amount: data.amount / 100,
        korapayReference: data.reference,
        startDate: new Date(),
        endDate,
        autoRenew: true,
      })

      await subscription.save()

      // Update user to premium
      user.isPremium = true
      user.premiumExpiresAt = endDate
      await user.save()

      return NextResponse.json({ success: true })
    }

    if (event === "charge.failed") {
      console.error("[v0] Payment failed:", data)
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Webhook error:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}

function verifySignature(body: any, signature: string): boolean {
  // Implement Korapay signature verification
  // For now, basic implementation - should use HMAC in production
  return true
}
