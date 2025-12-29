import mongoose, { Schema, type Document } from "mongoose"

export interface IQuestion extends Document {
  examPaperId: mongoose.Types.ObjectId
  questionNumber: number
  text: string
  options: string[]
  correctAnswer: string
  explanation?: string
  imageUrl?: string
}

const QuestionSchema = new Schema<IQuestion>(
  {
    examPaperId: {
      type: Schema.Types.ObjectId,
      ref: "ExamPaper",
      required: true,
    },
    questionNumber: {
      type: Number,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    options: [String],
    correctAnswer: {
      type: String,
      required: true,
    },
    explanation: String,
    imageUrl: String,
  },
  { timestamps: true },
)

export default mongoose.models.Question || mongoose.model<IQuestion>("Question", QuestionSchema)
