import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col" style={{ backgroundColor: "#0a0e27" }}>
      {/* Navigation */}
      <nav className="border-b" style={{ borderColor: "#1a1f3a" }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold" style={{ color: "#ffffff" }}>
            ExamPro
          </div>
          <div className="flex gap-4">
            <Link
              href="/login"
              className="px-6 py-2 rounded-lg font-semibold transition-colors"
              style={{ color: "#7a8dc8" }}
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-6 py-2 rounded-lg font-semibold"
              style={{ backgroundColor: "#14c7a3", color: "#0a0e27" }}
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-2xl text-center">
          <h1 className="text-5xl font-bold mb-6" style={{ color: "#ffffff" }}>
            Master Your CBT Exams
          </h1>
          <p className="text-xl mb-8" style={{ color: "#7a8dc8" }}>
            Practice with real exam papers from JAMB, WAEC, and NECO. Track your progress, get instant feedback, and ace
            your exams.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/register"
              className="px-8 py-3 rounded-lg font-semibold"
              style={{ backgroundColor: "#14c7a3", color: "#0a0e27" }}
            >
              Start Free
            </Link>
            <Link
              href="/login"
              className="px-8 py-3 rounded-lg font-semibold border"
              style={{ borderColor: "#2a3050", color: "#7a8dc8" }}
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t text-center py-6" style={{ borderColor: "#1a1f3a", color: "#7a8dc8" }}>
        <p>© 2025 ExamPro. All rights reserved.</p>
      </div>
    </div>
  )
}
