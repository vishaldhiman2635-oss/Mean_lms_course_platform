import express from "express";
import Course from "../models/Course.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  const courses = await Course.find().select("-quiz.correctIndex");
  res.json(courses);
});

router.post("/", async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json(course);
});

router.post("/:id/grade", async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });

  const { answers = [] } = req.body;
  let score = 0;
  course.quiz.forEach((q, idx) => {
    if (answers[idx] === q.correctIndex) score++;
  });
  const total = course.quiz.length;
  res.json({ score, total, percentage: total ? Math.round((score / total) * 100) : 0 });
});

export default router;
