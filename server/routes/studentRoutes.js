import express from "express";
import {
  addStudent,
  getStudents,
  deleteStudent,
} from "../controllers/student.controller.js";

const router = express.Router();

router.post("/", addStudent);
router.get("/", getStudents);
router.delete("/:id", deleteStudent);
router.put("/:id", updateStudent);

export default router;