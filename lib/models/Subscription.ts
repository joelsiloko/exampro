import mongoose, { Schema, type Document } from "mongoose"

export interface ISubscription extends Document {
  userId: mongoose.Types.ObjectId
  plan: "monthly" | "yearly"
  status: "active" | "pending" | "expired" | "cancelled"
  amount: number
  korapayReference: string
  startDate: Date
  endDate: Date
  autoRenew: boolean
}

const SubscriptionSchema = new Schema<ISubscription>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    plan: {
      type: String,
      enum: ["monthly", "yearly"],
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "pending", "expired", "cancelled"],
      default: "pending",
    },
    amount: {
      type: Number,
      required: true,
    },
    korapayReference: {
      type: String,
      required: true,
      unique: true,
    },
    startDate: Date,
    endDate: Date,
    autoRenew: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
)

export default mongoose.models.Subscription || mongoose.model<ISubscription>("Subscription", SubscriptionSchema)
