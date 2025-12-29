import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import ExamInterface from "@/components/exam/exam-interface"

interface ExamPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ExamPage({ params }: ExamPageProps) {
  const user = await getCurrentUser()

  if (!user || user.role !== "student") {
    redirect("/login")
  }

  const { id } = await params

  return <ExamInterface examPaperId={id} userId={user.userId} />
}
