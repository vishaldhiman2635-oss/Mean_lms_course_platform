import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  prompt: String,
  options: [String],
  correctIndex: Number,
});

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    instructor: { type: String, required: true },
    level: { type: String, default: "Intermediate" },
    lessons: [{ title: String, content: String, durationMin: Number }],
    quiz: [questionSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
