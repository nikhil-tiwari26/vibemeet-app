import httpStatus from "http-status";
import { User } from "../models/user.models.js";
import bcrypt, { hash } from "bcrypt"

import crypto from "crypto"
import { Meeting } from "../models/meeting.models.js";
const login = async (req, res) => {

    const { username, password } = req.body;

    // console.log("LOGIN request body:", { username, password });

    if (!username || !password) {
        return res.status(400).json({ message: "Please provide username and password" });
    }

    const normalizedUsername = String(username).trim().toLowerCase();

    if (!normalizedUsername) {
        return res.status(400).json({ message: "Username must not be blank" });
    }

    try {
        const user = await User.findOne({ username: normalizedUsername });
        // console.log("login user found", user);
        if (!user) {
            return res.status(httpStatus.NOT_FOUND).json({ message: "User not found" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid username or password" });
        }

        const token = crypto.randomBytes(20).toString("hex");

        user.token = token;
        await user.save();
        return res.status(httpStatus.OK).json({ token });

    } catch (e) {
        console.error("Login error:", e);
        return res.status(500).json({ message: "Something went wrong. Try again." });
    }
}


const register = async (req, res) => {
    const { name, username, password } = req.body;

    // console.log("REGISTER request body:", { name, username, password });

    if (!name || !username || !password) {
        return res.status(400).json({ message: "Please provide name, username, and password" });
    }

    const normalizedUsername = String(username).trim().toLowerCase();

    if (!normalizedUsername) {
        return res.status(400).json({ message: "Username must not be blank" });
    }

    try {
        const existingUser = await User.findOne({ username: normalizedUsername });
        // console.log("existingUser", existingUser);
        if (existingUser) {
            return res.status(httpStatus.CONFLICT).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const token = crypto.randomBytes(20).toString("hex");

        const newUser = new User({
            name: String(name).trim(),
            username: normalizedUsername,
            password: hashedPassword,
            token: token,
        });

        await newUser.save();

        return res.status(httpStatus.CREATED).json({ token, message: "User registered" });

    } catch (e) {
        console.error("Register error:", e);
        if (e.code === 11000) {
            return res.status(httpStatus.CONFLICT).json({ message: "User already exists" });
        }
        return res.status(500).json({ message: "Something went wrong. Try again." });
    }
}


const getUserHistory = async (req, res) => {
    const { token } = req.query;

    try {
        const user = await User.findOne({ token: token });
        const meetings = await Meeting.find({ user_id: user.username })
        res.json(meetings)
    } catch (e) {
        res.json({ message: `Something went wrong ${e}` })
    }
}

const addToHistory = async (req, res) => {
    const { token, meeting_code } = req.body;

    try {
        const user = await User.findOne({ token: token });

        const newMeeting = new Meeting({
            user_id: user.username,
            meetingCode: meeting_code
        })

        await newMeeting.save();

        res.status(httpStatus.CREATED).json({ message: "Added code to history" })
    } catch (e) {
        res.json({ message: `Something went wrong ${e}` })
    }
}


export { login, register, getUserHistory, addToHistory }
