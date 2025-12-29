import mongoose, { Schema, type Document } from "mongoose"

export interface IFavorite extends Document {
  userId: mongoose.Types.ObjectId
  questionId: mongoose.Types.ObjectId
}

const FavoriteSchema = new Schema<IFavorite>(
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
  },
  { timestamps: true },
)

export default mongoose.models.Favorite || mongoose.model<IFavorite>("Favorite", FavoriteSchema)
