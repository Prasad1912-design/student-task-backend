import Student from "../models/Student";
import { encrypt, decrypt } from "../utils/crypto";
import { Request, Response } from "express";
import bcrypt from "bcrypt";

// ================= LOGIN =================
export const login = async (req : Request, res : Response) => {
  try {
    const { email, password } = req.body;

    const user = await Student.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

     const isMatch = await bcrypt.compare(password, user.password);
     
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ================= INSERT =================
export const insertStudent = async (req : Request, res : Response) => {
  try {
    const encryptedData = {
      ...req.body,
      fullName: encrypt(req.body.fullName),
      email: req.body.email,
      gender: encrypt(req.body.gender),
      address: encrypt(req.body.address),
      courseEnrolled: encrypt(req.body.courseEnrolled),
      password: await bcrypt.hash(req.body.password, 10),
    };

    await Student.create(encryptedData);

    return res.status(200).json({
      success: true,
      message: "INSERTED",
    });

  } catch (err) {
    console.log("INSERT ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "NO INSERT",
    });
  }
};

// ================= GET ALL =================
export const getStudents = async (req : Request, res : Response) => {
  try {
    const students = await Student.find({}, { password: 0 });

    const decryptedData = students.map((student) => ({
      _id: student._id,
      fullName: decrypt(student.fullName),
      email: student.email,
      phoneNumber: student.phoneNumber,
      dob: student.dob,
      gender: decrypt(student.gender),
      address: decrypt(student.address),
      courseEnrolled: decrypt(student.courseEnrolled),
    }));

    return res.status(200).json({
      success: true,
      total: students.length,
      data: decryptedData,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error Occured",
      error,
    });
  }
};

// ================= GET BY ID =================
export const getStudentById = async (req : Request, res : Response) => {
  try {
    const student = await Student.findById(req.params.id).select("-password");

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    const decryptedStudent = {
      _id: student._id,
      fullName: decrypt(student.fullName),
      email: student.email,
      phoneNumber: student.phoneNumber,
      dob: student.dob,
      gender: decrypt(student.gender),
      address: decrypt(student.address),
      courseEnrolled: decrypt(student.courseEnrolled),
    };

    return res.status(200).json({
      success: true,
      data: decryptedStudent,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error Occured",
      error,
    });
  }
};

// ================= UPDATE =================
export const updateStudent = async (req : Request, res : Response) => {
  try {
    await Student.findByIdAndUpdate(req.params.id, {
      ...req.body,
      fullName: encrypt(req.body.fullName),
      email: req.body.email,
      gender: encrypt(req.body.gender),
      address: encrypt(req.body.address),
      courseEnrolled: encrypt(req.body.courseEnrolled),
    });

    return res.status(200).json({
      success: true,
      message: "Update Successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to Update",
      error,
    });
  }
};

// ================= DELETE =================
export const deleteStudent = async (req : Request, res : Response) => {
  try {
    await Student.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete",
      error,
    });
  }
};