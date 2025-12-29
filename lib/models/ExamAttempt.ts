import mongoose, { Schema, type Document } from "mongoose"

export interface IExamAttempt extends Document {
  userId: mongoose.Types.ObjectId
  examPaperId: mongoose.Types.ObjectId
  answers: Map<number, string>
  score: number
  totalQuestions: number
  timeTaken: number
  completed: boolean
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
    answers: {
      type: Map,
      of: String,
      default: new Map(),
    },
    score: {
      type: Number,
      default: 0,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    timeTaken: {
      type: Number,
      default: 0,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
)

export default mongoose.models.ExamAttempt || mongoose.model<IExamAttempt>("ExamAttempt", ExamAttemptSchema)
