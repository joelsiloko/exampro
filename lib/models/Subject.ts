import mongoose, { Schema, type Document } from "mongoose"

export interface ISubject extends Document {
  name: string
  code: string
  examTypeId: mongoose.Types.ObjectId
}

const SubjectSchema = new Schema<ISubject>(
  {
    name: {
      type: String,
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
    examTypeId: {
      type: Schema.Types.ObjectId,
      ref: "ExamType",
      required: true,
    },
  },
  { timestamps: true },
)

export default mongoose.models.Subject || mongoose.model<ISubject>("Subject", SubjectSchema)
