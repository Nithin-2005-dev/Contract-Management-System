import mongoose from "mongoose"

const BlueprintFieldSchema = new mongoose.Schema(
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
    }
  },
  { _id: false }
)
const BlueprintSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    fields: {
      type: [BlueprintFieldSchema],
      required: true
    }
  },
  {
    timestamps: true
  }
)
export const Blueprint = mongoose.model("Blueprint", BlueprintSchema)
