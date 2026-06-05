import userModel from '../models/userModel.js';
import validator from 'validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from "dotenv";

dotenv.config();

// ✅ Function to create a token with expiry
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// ✅ Route: Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required" });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ success: false, message: "User doesn't exist" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const token = createToken(user._id);
        res.status(200).json({ success: true, token });

    } catch (error) {
        console.error("❌ Login Error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// ✅ Route: Register User
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // 🔹 Check for missing fields
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required!" });
        }

        // 🔹 Check if user already exists
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        // 🔹 Validate email format
        if (!validator.isEmail(email)) {
            return res.status(400).json({ success: false, message: "Please enter a valid email" });
        }

        // 🔹 Validate strong password
        if (!validator.isStrongPassword(password, { minLength: 8, minNumbers: 1, minUppercase: 1 })) {
            return res.status(400).json({ success: false, message: "Password must be 8+ characters long, with numbers & uppercase" });
        }

        // 🔹 Hash password before saving
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 🔹 Create new user
        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        });

        const user = await newUser.save();
        const token = createToken(user._id);

        res.status(201).json({ success: true, token });

    } catch (error) {
        console.error("❌ Register Error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// ✅ Route: Admin Login


const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // ✅ Verify admin credentials from .env
        if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        // ✅ Generate a secure JWT token
        const token = jwt.sign(
            { email, role: "admin" }, // The token contains email and admin role
            process.env.JWT_SECRET,
            { expiresIn: "20d" } // Token expires in 7 days
        );

        // ✅ Return the token
        res.status(200).json({ success: true, token });
    } catch (error) {
        console.error("🔥 Admin Login Error:", error);
        res.status(500).json({ success: false, message: "Server error. Please try again later." });
    }
};


export { loginUser, registerUser, adminLogin };
