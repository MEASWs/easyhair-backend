import { Request, Response } from "express";
import User from "../models/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import env from "../config/env";

const authController = {
    register: async (req: Request, res: Response): Promise<Response> => {
        try {
            const { username, password, email, phone } = req.body;

            if (!username || !password || !phone) {
                return res.status(400).json({ message: "Missing required fields" });
            }
            if (password.length < 8) {
                return res.status(400).json({ message: "Password too short" });
            }

            // เช็คซ้ำ (username / email)
            const existingUser = await User.findOne({
                $or: [{ username }, { email }]
            });

            if (existingUser) {
                return res.status(400).json({
                    message: "Username or Email already exists"
                });
            }

            const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;
            const hashedPassword = await bcrypt.hash(password, saltRounds);

            const newUser = new User({
                username,
                password: hashedPassword,
                email,
                phone
            });
            await newUser.save();

            return res.status(201).json({
                message: "User registered successfully"
            });

        } catch (error: unknown) {
            return res.status(500).json({
                message: "Server error",
                error: error instanceof Error ? error.message : "Unknown error"
            });
        }
    },

    login: async (req: Request, res: Response): Promise<Response> => {
        try {
            const { username, password } = req.body;

            if (!username || !password) {
                return res.status(400).json({ message: "Missing required fields" });
            }

            const user = await User.findOne({ username });

            if (!user) {
                return res.status(401).json({ message: "Invalid credentials" });
            }

            const passwordMatch = await bcrypt.compare(password, user.password);

            if (!passwordMatch) {
                return res.status(401).json({ message: "Invalid credentials" });
            }

            if (!env.jwtSecretKey) {
                throw new Error("JWT_SECRET_KEY is not defined");
            }
            
            const token = jwt.sign(
                {
                    userId: user._id,
                    role: user.role,
                },
                env.jwtSecretKey,
                {
                    expiresIn: "9h",
                }
            );
            
            return res.json({
                message: "User logged in successfully",
                token
            });

        } catch (error: unknown) {
            return res.status(500).json({
                message: "Server error",
                error: error instanceof Error ? error.message : "Unknown error"
            });
        }
    },

    logout: async (_req: Request, res: Response): Promise<Response> => {
        return res.json({
            message: "User logged out successfully"
        });
    }
};

export default authController;
