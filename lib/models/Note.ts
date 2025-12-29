import mongoose, { Schema, type Document } from "mongoose"

export interface INote extends Document {
  userId: mongoose.Types.ObjectId
  questionId: mongoose.Types.ObjectId
  content: string
}

const NoteSchema = new Schema<INote>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    questionId: {
      type: Schema.Types.ObjectId,
      ref: "Question",
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
)

export default mongoose.models.Note || mongoose.model<INote>("Note", NoteSchema)
