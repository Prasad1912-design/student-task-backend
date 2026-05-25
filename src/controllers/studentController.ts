// src/controllers/studentController.ts

import Student from "../models/Student";

import {
  encryptFrontend,
  decryptFrontend,
  encryptBackend,
  decryptBackend
} from "../utils/crypto";

import { Request, Response } from "express";

import bcrypt from "bcrypt";



// ======================================================
// LOGIN
// ======================================================

export const login = async (
  req: Request,
  res: Response
) => {

  try {

    const { email, password } = req.body;

    // FRONTEND ENCRYPTED VALUES
    // email => frontend(email)
    // password => frontend(password)

    // PASSWORD TO PLAIN TEXT
    const plainPassword =
      decryptFrontend(password);

    // FETCH USERS
    const users = await Student.find();

    // FIND USER
    const user = users.find((user) => {

      // REMOVE BACKEND LAYER
      const frontendEncryptedEmail =
        decryptBackend(user.email);

      // REMOVE FRONTEND LAYER
      const plainEmail =
        decryptFrontend(frontendEncryptedEmail);

      // INPUT EMAIL
      const enteredPlainEmail =
        decryptFrontend(email);

      return plainEmail === enteredPlainEmail;

    });


    // USER NOT FOUND
    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    }


    // PASSWORD CHECK
    const isMatch = await bcrypt.compare(
      plainPassword,
      user.password
    );

    // INVALID PASSWORD
    if (!isMatch) {

      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });

    }

    // SUCCESS
    return res.status(200).json({
      success   : true,
      message   : "Login successful",
      user      : user._id, // Send user Id to the frontend
      userEmail : decryptBackend(user.email) // Send user Email to the frontend (only frontend encrypt remains)
    });

  }
  catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server error",
      error
    });

  }
};



// ======================================================
// INSERT STUDENT
// ======================================================

// insertStudent controller

export const insertStudent = async (
  req: Request,
  res: Response
) => {

  try {

    // ==========================================
    // ARRAY FROM FRONTEND
    // ==========================================

    const students = req.body.students;

    // ==========================================
    // VALIDATION
    // ==========================================

    if (!students || students.length === 0) {

      return res.status(400).json({
        success: false,
        message: "No students received",
      });

    }

    // ==========================================
    // FETCH EXISTING USERS
    // ==========================================

    const existingUsers =
      await Student.find();

    // ==========================================
    // FINAL ARRAY
    // ==========================================

    const finalStudents = [];

    // ==========================================
    // DUPLICATE EMAILS ARRAY
    // ==========================================

    const duplicateEmails: string[] = [];

    // ==========================================
    // LOOP ALL STUDENTS
    // ==========================================

    for (const student of students) {

      const {
        fullName,
        email,
        phoneNumber,
        dob,
        gender,
        address,
        courseEnrolled,
        password
      } = student;

      // ======================================
      // FRONTEND DECRYPT
      // ======================================

      const plainFullName =
        decryptFrontend(fullName);

      const plainEmail =
        decryptFrontend(email);

      const plainPhone =
        decryptFrontend(phoneNumber);

      const plainGender =
        decryptFrontend(gender);

      const plainAddress =
        decryptFrontend(address);

      const plainCourse =
        decryptFrontend(courseEnrolled);

      const plainPassword =
        decryptFrontend(password);

      // ======================================
      // CHECK EMAIL EXISTS IN DB
      // ======================================

      for (const oldUser of existingUsers) {

        const frontendEncryptedEmail =
          decryptBackend(oldUser.email);

        const decryptedEmail =
          decryptFrontend(frontendEncryptedEmail);

        if (decryptedEmail === plainEmail) {

          duplicateEmails.push(plainEmail);

        }

      }

      // ======================================
      // FRONTEND RE-ENCRYPT
      // ======================================

      const frontendEncryptedData = {

        fullName:
          encryptFrontend(plainFullName),

        email:
          encryptFrontend(plainEmail),

        phoneNumber:
          encryptFrontend(plainPhone),

        gender:
          encryptFrontend(plainGender),

        address:
          encryptFrontend(plainAddress),

        courseEnrolled:
          encryptFrontend(plainCourse),
      };

      // ======================================
      // BACKEND ENCRYPT
      // ======================================

      const finalData = {

        fullName:
          encryptBackend(
            frontendEncryptedData.fullName
          ),

        email:
          encryptBackend(
            frontendEncryptedData.email
          ),

        phoneNumber:
          encryptBackend(
            frontendEncryptedData.phoneNumber
          ),

        dob,

        gender:
          encryptBackend(
            frontendEncryptedData.gender
          ),

        address:
          encryptBackend(
            frontendEncryptedData.address
          ),

        courseEnrolled:
          encryptBackend(
            frontendEncryptedData.courseEnrolled
          ),

        password:
          await bcrypt.hash(
            plainPassword,
            10
          ),
      };

      finalStudents.push(finalData);

    }

    // ==========================================
    // RETURN DB DUPLICATES
    // ==========================================

    if (duplicateEmails.length > 0) {

      return res.status(400).json({
        success: false,
        message: "Email Id already exist",
        duplicateEmails
      });

    }

    // ==========================================
    // INSERT ALL STUDENTS
    // ==========================================

    await Student.insertMany(finalStudents);

    // ==========================================
    // SUCCESS
    // ==========================================

    return res.status(200).json({
      success: true,
      message: "Students inserted successfully",
    });

  }
  catch (error) {

    return res.status(500).json({
      success: false,
      message: "Insert failed",
      error
    });

  }

};



// ======================================================
// GET ALL STUDENTS
// ======================================================

export const getStudents = async (
  req: Request,
  res: Response
) => {

  try {

    const students = await Student.find(
      {},
      { password: 0 }
    );

    const decryptedData = students.map((student) => ({

      _id: student._id,

      fullName:
          decryptBackend(student.fullName),

      email:
          decryptBackend(student.email),

      phoneNumber:
          decryptBackend(student.phoneNumber),

      dob: student.dob,

      gender:
          decryptBackend(student.gender),

      address:
          decryptBackend(student.address),


      courseEnrolled:
          decryptBackend(student.courseEnrolled),
    }));

    return res.status(200).json({
      success: true,
      total: students.length,
      data: decryptedData,
    });

  }
  catch (error) {

    return res.status(500).json({
      success: false,
      message: "Failed to fetch students",
      error
    });

  }
};



// ======================================================
// GET STUDENT BY ID
// ======================================================

export const getStudentById = async (
  req: Request,
  res: Response
) => {

  try {

    const student = await Student
      .findById(req.params.id)
      .select("-password");

    if (!student) {

      return res.status(404).json({
        success: false,
        message: "Student not found",
      });

    }

    const decryptedStudent = {

      _id: student._id,

      fullName:
          decryptBackend(student.fullName),

      email:
          decryptBackend(student.email),

      phoneNumber:
          decryptBackend(student.phoneNumber),

      dob: student.dob,

      gender:
          decryptBackend(student.gender),

      address:
          decryptBackend(student.address),

      courseEnrolled:
          decryptBackend(student.courseEnrolled),
    };

    return res.status(200).json({
      success: true,
      data: decryptedStudent,
    });

  }
  catch (error) {

    return res.status(500).json({
      success: false,
      message: "Failed to fetch student",
      error
    });

  }
};



// ======================================================
// UPDATE STUDENT
// ======================================================

export const updateStudent = async (
  req: Request,
  res: Response
) => {

  try {

    const {
      fullName,
      email,
      phoneNumber,
      dob,
      gender,
      address,
      courseEnrolled
    } = req.body;

    // ==========================================
    // DECRYPT FRONTEND VALUES
    // ==========================================

    const plainFullName =
      decryptFrontend(fullName);

    const plainEmail =
      decryptFrontend(email);

    const plainPhone =
      decryptFrontend(phoneNumber);

    const plainGender =
      decryptFrontend(gender);

    const plainAddress =
      decryptFrontend(address);

    const plainCourse =
      decryptFrontend(courseEnrolled);

    // ==========================================
    // DUPLICATE CHECK
    // ==========================================

    const users = await Student.find();

    const existingUser = users.find((user) => {

      const frontendEncryptedEmail =
        decryptBackend(user.email);

      const decryptedEmail =
        decryptFrontend(frontendEncryptedEmail);

      return (
        decryptedEmail === plainEmail
        &&
        user._id.toString()
          !== req.params.id
      );

    });

    if (existingUser) {

      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });

    }

    // ==========================================
    // FRONTEND RE-ENCRYPT
    // ==========================================

    const frontendEncryptedData = {

      fullName:
        encryptFrontend(plainFullName),

      email:
        encryptFrontend(plainEmail),

      phoneNumber:
        encryptFrontend(plainPhone),

      gender:
        encryptFrontend(plainGender),

      address:
        encryptFrontend(plainAddress),

      courseEnrolled:
        encryptFrontend(plainCourse),
    };

    // ==========================================
    // BACKEND ENCRYPT + UPDATE
    // ==========================================

    await Student.findByIdAndUpdate(
      req.params.id,
      {

        fullName:
          encryptBackend(
            frontendEncryptedData.fullName
          ),

        email:
          encryptBackend(
            frontendEncryptedData.email
          ),

        phoneNumber:
          encryptBackend(
            frontendEncryptedData.phoneNumber
          ),

        dob,

        gender:
          encryptBackend(
            frontendEncryptedData.gender
          ),

        address:
          encryptBackend(
            frontendEncryptedData.address
          ),

        courseEnrolled:
          encryptBackend(
            frontendEncryptedData.courseEnrolled
          ),
      }
    );

    return res.status(200).json({
      success: true,
      message: "Updated successfully",
    });

  }
  catch (error) {

    return res.status(500).json({
      success: false,
      message: "Update failed",
      error
    });

  }
};



// ======================================================
// DELETE STUDENT
// ======================================================

export const deleteStudent = async (
  req: Request,
  res: Response
) => {

  try {

    await Student.findByIdAndDelete(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: "Deleted successfully",
    });

  }
  catch (error) {

    return res.status(500).json({
      success: false,
      message: "Delete failed",
      error
    });

  }
};