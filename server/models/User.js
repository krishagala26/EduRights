// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     passwordHash: { type: String, required: true },
//     ageGroup: { type: String, enum: ["8-11", "12-16"], default: "8-11" },
//     points: { type: Number, default: 0 },
//     level: { type: Number, default: 1 },
//     badges: [{ type: String }],
//   },
//   { timestamps: true }
// );

// export default mongoose.model("User", userSchema);


import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    age: { type: Number, required: true, min: [8, "Age must be at least 8"] },
    ageGroup: { type: String, enum: ["kids", "teen", "all"], default: "kids" },
    role: { type: String, enum: ["kid", "teen", "mentor", "admin"], default: "kid" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);