import mongoose, { Schema, type Document } from "mongoose"

export interface IExamAttempt extends Document {
  userId: mongoose.Types.ObjectId
  examPaperId: mongoose.Types.ObjectId
  answers: {
    questionNumber: number
    userAnswer: string | null
    correctAnswer: string
    isCorrect: boolean
  }[]
  scorePercentage: number
  correctCount: number
  totalQuestions: number
  duration: number
  mode: "timed" | "practice"
  createdAt: Date
}

const ExamAttemptSchema = new Schema<IExamAttempt>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    examPaperId: {
      type: Schema.Types.ObjectId,
      ref: "ExamPaper",
      required: true,
    },
    answers: [
      {
        questionNumber: Number,
        userAnswer: String,
        correctAnswer: String,
        isCorrect: Boolean,
      },
    ],
    scorePercentage: {
      type: Number,
      required: true,
    },
    correctCount: {
      type: Number,
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    duration: {
      type: Number,
      default: 0,
    },
    mode: {
      type: String,
      enum: ["timed", "practice"],
      default: "practice",
    },
  },
  { timestamps: true },
)

export default mongoose.models.ExamAttempt || mongoose.model<IExamAttempt>("ExamAttempt", ExamAttemptSchema)
