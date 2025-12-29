import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { plan } = await request.json()

    if (!["monthly", "yearly"].includes(plan)) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 })
    }

    const amount = plan === "monthly" ? 2999 : 29999

    // Initialize Korapay payment
    const korapayResponse = await fetch("https://api.korapay.com/api/v1/charges/initialize", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.KORAPAY_SECRET_KEY}`,
      },
      body: JSON.stringify({
        amount: amount * 100,
        currency: "NGN",
        customer: {
          email: user.email,
          name: user.email.split("@")[0],
        },
        merchant_ref: `${user.userId}-${Date.now()}`,
        description: `ExamPro ${plan === "monthly" ? "Monthly" : "Yearly"} Subscription`,
        notification_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/payments/webhook`,
      }),
    })

    const korapayData = await korapayResponse.json()

    if (!korapayData.status) {
      throw new Error(korapayData.message || "Payment initialization failed")
    }

    return NextResponse.json({
      success: true,
      paymentLink: korapayData.data.checkout_url,
      reference: korapayData.data.reference,
    })
  } catch (error) {
    console.error("[v0] Payment initialize error:", error)
    return NextResponse.json({ error: "Failed to initialize payment" }, { status: 500 })
  }
}
