import mongoose from "mongoose"

const ContractFieldSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["text", "date", "signature", "checkbox"],
      required: true
    },
    label: {
      type: String,
      required: true
    },
    position: {
      x: { type: Number, required: true },
      y: { type: Number, required: true }
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    }
  },
  { _id: false }
)

const ContractSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    blueprintId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Blueprint",
      required: true
    },
    status: {
      type: String,
      enum: [
        "CREATED",
        "APPROVED",
        "SENT",
        "SIGNED",
        "LOCKED",
        "REVOKED"
      ],
      default: "CREATED"
    },
    fields: {
      type: [ContractFieldSchema],
      required: true
    }
  },
  { timestamps: true }
)

export const Contract = mongoose.model("Contract", ContractSchema)
