import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import connectDB from "@/lib/db"
import ExamPaper from "@/lib/models/ExamPaper"
import Question from "@/lib/models/Question"
import ExamType from "@/lib/models/ExamType"
import Subject from "@/lib/models/Subject"
import { parsePDFWithGemini } from "@/lib/gemini"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const examTypeCode = formData.get("examTypeCode") as string
    const subjectName = formData.get("subjectName") as string
    const year = Number.parseInt(formData.get("year") as string)

    if (!file || !examTypeCode || !subjectName || !year) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const validMimeTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]
    if (!validMimeTypes.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type. Only PDF and DOCX are supported." }, { status: 400 })
    }

    const arrayBuffer = await file.arrayBuffer()
    const base64 = Buffer.from(arrayBuffer).toString("base64")

    await connectDB()

    let examType = await ExamType.findOne({ code: examTypeCode.toUpperCase() })
    if (!examType) {
      examType = new ExamType({
        name: examTypeCode.toUpperCase(),
        code: examTypeCode.toUpperCase(),
      })
      await examType.save()
    }

    let subject = await Subject.findOne({ name: subjectName })
    if (!subject) {
      subject = new Subject({
        name: subjectName,
        code: subjectName.toUpperCase().substring(0, 3),
      })
      await subject.save()
    }

    const mimeType = file.type as
      | "application/pdf"
      | "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    const parsedQuestions = await parsePDFWithGemini(base64, mimeType)

    if (parsedQuestions.length === 0) {
      return NextResponse.json(
        {
          error: "Could not extract questions from file. Please ensure the file contains properly formatted questions.",
        },
        { status: 400 },
      )
    }

    const examPaper = new ExamPaper({
      examTypeId: examType._id,
      subjectId: subject._id,
      year,
      totalQuestions: parsedQuestions.length,
      duration: 180,
      fileUrl: `exam-${year}-${subjectName}`,
    })

    await examPaper.save()

    const questionDocs = parsedQuestions.map((q) => ({
      examPaperId: examPaper._id,
      questionNumber: q.questionNumber,
      text: q.text,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
    }))

    await Question.insertMany(questionDocs)

    return NextResponse.json({
      success: true,
      examPaperId: examPaper._id,
      totalQuestions: parsedQuestions.length,
      questions: parsedQuestions,
    })
  } catch (error) {
    console.error("[v0] Upload error:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Upload failed. Please try again.",
      },
      { status: 500 },
    )
  }
}
