import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import StudentDashboard from "@/components/student/student-dashboard"
import Link from "next/link"

export default async function StudentPage() {
  const user = await getCurrentUser()

  if (!user || user.role !== "student") {
    redirect("/login")
  }

  return (
    <>
      {/* Premium Banner for Free Users */}
      {!user.isPremium && (
        <div
          className="bg-gradient-to-r px-6 py-4 border-b"
          style={{
            background: "linear-gradient(90deg, #0f1229 0%, rgba(20, 199, 163, 0.1) 100%)",
            borderColor: "#1a1f3a",
          }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div>
              <p className="font-semibold" style={{ color: "#ffffff" }}>
                Unlock unlimited exams with Premium
              </p>
              <p style={{ color: "#7a8dc8" }} className="text-sm">
                View answers, export notes, and track your progress
              </p>
            </div>
            <Link href="/pricing">
              <button
                className="px-6 py-2 rounded-lg font-semibold"
                style={{ backgroundColor: "#14c7a3", color: "#0a0e27" }}
              >
                Upgrade Now
              </button>
            </Link>
          </div>
        </div>
      )}

      <StudentDashboard userId={user.userId} isPremium={user.isPremium} />
    </>
  )
}
