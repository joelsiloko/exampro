import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import ExamResults from "@/components/exam/exam-results"

interface ResultsPageProps {
  params: Promise<{
    id: string
  }>
  searchParams: Promise<{
    attemptId?: string
  }>
}

export default async function ResultsPage({ params, searchParams }: ResultsPageProps) {
  const user = await getCurrentUser()

  if (!user || user.role !== "student") {
    redirect("/login")
  }

  const { id } = await params
  const { attemptId } = await searchParams

  return <ExamResults examPaperId={id} attemptId={attemptId || ""} userId={user.userId} isPremium={user.isPremium} />
}
