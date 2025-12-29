import mongoose, { Schema, type Document } from "mongoose"

export interface IExamPaper extends Document {
  examTypeId: mongoose.Types.ObjectId
  subjectId: mongoose.Types.ObjectId
  year: number
  totalQuestions: number
  duration: number
  fileUrl?: string
}

const ExamPaperSchema = new Schema<IExamPaper>(
  {
    examTypeId: {
      type: Schema.Types.ObjectId,
      ref: "ExamType",
      required: true,
    },
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: "Subject",
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    duration: {
      type: Number,
      required: true,
      default: 180,
    },
    fileUrl: String,
  },
  { timestamps: true },
)

export default mongoose.models.ExamPaper || mongoose.model<IExamPaper>("ExamPaper", ExamPaperSchema)
