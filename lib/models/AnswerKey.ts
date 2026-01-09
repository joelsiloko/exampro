import mongoose, { Schema, type Document } from "mongoose"

export interface IAnswerKey extends Document {
  examPaperId: mongoose.Types.ObjectId
  answers: {
    questionNumber: number
    correctAnswer: string
    explanation?: string
  }[]
  uploadedBy: mongoose.Types.ObjectId
  uploadedAt: Date
}

const AnswerKeySchema = new Schema<IAnswerKey>(
  {
    examPaperId: {
      type: Schema.Types.ObjectId,
      ref: "ExamPaper",
      required: true,
    },
    answers: [
      {
        questionNumber: Number,
        correctAnswer: String,
        explanation: String,
      },
    ],
    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.models.AnswerKey || mongoose.model<IAnswerKey>("AnswerKey", AnswerKeySchema)
