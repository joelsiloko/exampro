"use client"

import { useState } from "react"
import type { JWTPayload } from "@/lib/auth"

interface PricingPageProps {
  user: JWTPayload | null
}

export default function PricingPage({ user }: PricingPageProps) {
  const [loading, setLoading] = useState(false)

  const handleSubscribe = async (plan: "monthly" | "yearly") => {
    if (!user) {
      window.location.href = "/login"
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/payments/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      })

      const data = await response.json()
      if (data.success && data.paymentLink) {
        window.location.href = data.paymentLink
      }
    } catch (error) {
      console.error("[v0] Subscribe error:", error)
      alert("Failed to start payment. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const plans = [
    {
      name: "Monthly",
      price: "₦2,999",
      period: "per month",
      features: [
        "Unlimited mock exams",
        "View answers & explanations",
        "Export notes to PDF",
        "Priority support",
        "Access all past papers",
      ],
      plan: "monthly" as const,
    },
    {
      name: "Yearly",
      price: "₦29,999",
      period: "per year",
      features: [
        "Everything in Monthly",
        "Save ₦6,000 per year",
        "Early access to new papers",
        "Dedicated support",
        "Custom study plans",
      ],
      plan: "yearly" as const,
      popular: true,
    },
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a0e27" }}>
      {/* Header */}
      <div className="border-b text-center py-12" style={{ borderColor: "#1a1f3a" }}>
        <h1 className="text-4xl font-bold mb-4" style={{ color: "#ffffff" }}>
          Upgrade to Premium
        </h1>
        <p className="max-w-2xl mx-auto" style={{ color: "#7a8dc8" }}>
          Unlock unlimited access to all exam papers, view detailed answers, and boost your exam preparation
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.plan}
              className={`p-8 rounded-xl border-2 relative transition-all ${plan.popular ? "md:scale-105" : ""}`}
              style={{
                backgroundColor: "#0f1229",
                borderColor: plan.popular ? "#14c7a3" : "#1a1f3a",
              }}
            >
              {plan.popular && (
                <div
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full text-sm font-semibold"
                  style={{ backgroundColor: "#14c7a3", color: "#0a0e27" }}
                >
                  Most Popular
                </div>
              )}

              <h2 className="text-2xl font-bold mb-2" style={{ color: "#ffffff" }}>
                {plan.name}
              </h2>
              <div className="mb-6">
                <span className="text-4xl font-bold" style={{ color: "#14c7a3" }}>
                  {plan.price}
                </span>
                <span style={{ color: "#7a8dc8" }}> {plan.period}</span>
              </div>

              <button
                onClick={() => handleSubscribe(plan.plan)}
                disabled={loading || (user?.isPremium && user?.isPremium)}
                className="w-full py-3 rounded-lg font-semibold mb-8 disabled:opacity-50"
                style={{
                  backgroundColor: plan.popular ? "#14c7a3" : "#1a1f3a",
                  color: plan.popular ? "#0a0e27" : "#7a8dc8",
                }}
              >
                {loading ? "Processing..." : user?.isPremium ? "Current Plan" : "Subscribe Now"}
              </button>

              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <span style={{ color: "#14c7a3" }} className="text-xl">
                      ✓
                    </span>
                    <span style={{ color: "#7a8dc8" }}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-2xl mx-auto px-6 py-12 border-t" style={{ borderColor: "#1a1f3a" }}>
        <h2 className="text-2xl font-bold mb-8" style={{ color: "#ffffff" }}>
          FAQ
        </h2>
        <div className="space-y-6">
          {[
            { q: "Can I cancel my subscription anytime?", a: "Yes, you can cancel anytime with no penalties." },
            { q: "Is there a free trial?", a: "Yes, all students get 3 free mock exams per day." },
            { q: "What payment methods do you accept?", a: "We accept all major payment methods via Korapay." },
          ].map((faq, i) => (
            <div key={i} className="p-6 rounded-lg" style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}>
              <h3 className="font-bold mb-2" style={{ color: "#ffffff" }}>
                {faq.q}
              </h3>
              <p style={{ color: "#7a8dc8" }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
