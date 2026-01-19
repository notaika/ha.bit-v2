import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db.js";
import { ResultSetHeader } from "mysql2";

// Sign-up
export const userSignUp = async (req: Request, res: Response) => {
  try {
    // get the username, email and password from user request (React form)
    const { username, email, password } = req.body;

    // find all matching users in database with same email
    const [existingUsers]: any[] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
    );

    // if a user with request email exists, send an error message and cancel signup
    if (existingUsers.length > 0) {
      return res.status(400).json({
        error: "Email already in use.",
      });
    } else if (!username || !email || !password) {
      return res.status(400).json({
        error: "Username, email or password cannot be null",
      });
    }

    // create the user account
    // 1 - STORE AND HASH PASSWORD
    // 1.1 - generate salt and hash the password
    const salt: string = await bcrypt.genSalt(10);
    const hashedPassword: string = await bcrypt.hash(password, salt);

    // 1.2 - store username, email and hashed password onto database
    const [storedUser] = await db.query<ResultSetHeader>(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      [username, email, hashedPassword],
    );
    // 1.3 - auto increment new userID
    const newUserID = storedUser.insertId;

    // User successfully created message.
    res.status(201).json({ message: "User created", success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      message: "Server error during signup",
    });
  }
};
