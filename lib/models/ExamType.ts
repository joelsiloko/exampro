import mongoose, { Schema, type Document } from "mongoose"

export interface IExamType extends Document {
  name: string
  code: string
  description?: string
}

const ExamTypeSchema = new Schema<IExamType>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },
    description: String,
  },
  { timestamps: true },
)

export default mongoose.models.ExamType || mongoose.model<IExamType>("ExamType", ExamTypeSchema)
