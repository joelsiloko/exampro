import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <nav className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">ExamPro</div>
          <div className="flex gap-4">
            <Link
              href="/login"
              className="px-6 py-2 rounded-lg font-semibold transition-colors text-primary hover:bg-secondary"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-6 py-2 rounded-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-2xl text-center">
          <h1 className="text-5xl font-bold mb-6 text-foreground">Master Your CBT Exams</h1>
          <p className="text-xl mb-8 text-muted-foreground">
            Practice with real exam papers from JAMB, WAEC, and NECO. Track your progress, get instant feedback, and ace
            your exams.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/register"
              className="px-8 py-3 rounded-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Start Free
            </Link>
            <Link
              href="/login"
              className="px-8 py-3 rounded-lg font-semibold border border-border text-primary hover:bg-secondary"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t bg-white text-center py-6 text-muted-foreground">
        <p>© 2025 ExamPro. All rights reserved.</p>
      </div>
    </div>
  )
}
