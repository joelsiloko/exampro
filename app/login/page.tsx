"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<"student" | "admin">("student")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const data = await response.json()
        setError(data.error || "Login failed")
        return
      }

      const data = await response.json()
      router.push(role === "admin" ? "/admin" : "/student")
    } catch (err) {
      setError("An error occurred. Please try again.")
      console.error("[v0] Login error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#0a0e27" }}>
      <div className="w-full max-w-md">
        <div className="p-8 rounded-xl" style={{ backgroundColor: "#0f1229", border: "1px solid #1a1f3a" }}>
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold" style={{ color: "#ffffff" }}>
              Welcome Back
            </h1>
            <p className="mt-2" style={{ color: "#7a8dc8" }}>
              Sign in to your account
            </p>
          </div>

          {/* Role Selection */}
          <div className="flex gap-3 mb-8">
            <button
              type="button"
              onClick={() => setRole("student")}
              className="flex-1 py-2 px-4 rounded-lg font-semibold transition-all"
              style={{
                backgroundColor: role === "student" ? "#14c7a3" : "#1a1f3a",
                color: role === "student" ? "#0a0e27" : "#7a8dc8",
              }}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => setRole("admin")}
              className="flex-1 py-2 px-4 rounded-lg font-semibold transition-all"
              style={{
                backgroundColor: role === "admin" ? "#14c7a3" : "#1a1f3a",
                color: role === "admin" ? "#0a0e27" : "#7a8dc8",
              }}
            >
              Admin
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="p-4 rounded-lg" style={{ backgroundColor: "#3d1f1f", color: "#ff6b6b" }}>
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "#7a8dc8" }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg border transition-colors"
                style={{
                  backgroundColor: "#1a1f3a",
                  borderColor: "#2a3050",
                  color: "#ffffff",
                }}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "#7a8dc8" }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg border transition-colors"
                style={{
                  backgroundColor: "#1a1f3a",
                  borderColor: "#2a3050",
                  color: "#ffffff",
                }}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold transition-all mt-6"
              style={{
                backgroundColor: "#14c7a3",
                color: "#0a0e27",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p style={{ color: "#7a8dc8" }}>
              Don't have an account?{" "}
              <Link href="/register" className="font-semibold" style={{ color: "#14c7a3" }}>
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
