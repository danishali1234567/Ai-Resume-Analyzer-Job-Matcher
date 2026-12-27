
import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    fileName: String,
    filePath: String,

    targetRole: {
      type: String,
      default: "MERN Stack Developer"
    },

    jobDescription: {
      type: String,
      default: ""
    },

    extractedText: String,

    analysis: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },

    score: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);
