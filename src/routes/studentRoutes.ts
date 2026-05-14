import express from "express";
import {
  login,
  insertStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} from "../controllers/studentController";

const router = express.Router();

router.post("/login", login);
router.post("/insertStudent", insertStudent);
router.get("/students", getStudents);
router.get("/studentData/:id", getStudentById);
router.put("/updateStudent/:id", updateStudent);
router.delete("/deleteStudent/:id", deleteStudent);

export default router;