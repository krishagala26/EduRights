// import mongoose from "mongoose";

// const moduleSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     ageGroup: { type: String, enum: ["8-11", "12-16", "all"], default: "all" },
//     content: { type: String, required: true }, // story/lesson body
//     order: { type: Number, default: 0 },
//     quizId: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz" },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Module", moduleSchema);

import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true },
    body: { type: String, required: true },
    keyTakeaway: { type: String },
  },
  { _id: false }
);

const moduleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    order: { type: Number, required: true, default: 1 },
    category: { type: String, required: true }, // e.g., "RTE Act", "POCSO", "Safety"
    ageGroup: {
      type: String,
      enum: ["kids", "teen", "all"],
      default: "all",
    },
    summary: { type: String, required: true },
    sections: { type: [sectionSchema], default: [] },
    xpReward: { type: Number, default: 100 },
    estimatedMinutes: { type: Number, default: 5 },
    badgeId: { type: String, default: "" },
  },
  { timestamps: true }
);

const Module = mongoose.model("Module", moduleSchema);
export default Module;