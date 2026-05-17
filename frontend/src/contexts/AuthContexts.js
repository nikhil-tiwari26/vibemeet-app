import axios from "axios";
import httpStatus from "http-status";
import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import server from "../environment";


export const AuthContext = createContext({});

const client = axios.create({
    baseURL: `${server}/api/v1/users`
});

export const AuthProvider = ({ children }) => {

    const [userData, setUserData] = useState(null); // ✅ FIXED

    const router = useNavigate();


    // ================= REGISTER =================
    const handleRegister = async (name, username, password) => {
        if (!name || !username || !password) {
            return { success: false, message: "Name, username, and password are required" };
        }

        try {
            let request = await client.post("/register", {
                name,
                username,
                password,
            });

            if (request.data.token) {
                localStorage.setItem("token", request.data.token);
                setUserData({ username });
                router("/home");
            }

            return { success: true, message: request.data.message };

        } catch (err) {
            console.error("Register Error:", err.response?.data || err.message);
            return { success: false, message: err.response?.data?.message || "Registration failed" };
        }
    };


    // ================= LOGIN =================
    const handleLogin = async (username, password) => {
        if (!username || !password) {
            return { success: false, message: "Username and password are required" };
        }

        try {
            let request = await client.post("/login", {
                username,
                password,
            });

            console.log("LOGIN DATA:", request.data);

            if (request.status >= 200 && request.status < 300) {
                localStorage.setItem("token", request.data.token);

                setUserData({ username });

                router("/home");
                return { success: true, message: "Login successful" };
            }

            return { success: false, message: "Login failed" };
        } catch (err) {
            console.error("Login Error:", err.response?.data || err.message);
            return { success: false, message: err.response?.data?.message || "Login failed" };
        }
    };


    // ================= GET HISTORY =================
    const getHistoryOfUser = async () => {
        try {
            let request = await client.get("/get_all_activity", {
                params: {
                    token: localStorage.getItem("token")
                }
            });

            return request.data;

        } catch (err) {
            console.error("History Error:", err.response?.data || err.message);
            return [];
        }
    };


    // ================= ADD HISTORY =================
    const addToUserHistory = async (meetingCode) => {
        try {
            let request = await client.post("/add_to_activity", {
                token: localStorage.getItem("token"),
                meeting_code: meetingCode
            });

            return request.data;

        } catch (e) {
            console.error("Add History Error:", e.response?.data || e.message);
            return null;
        }
    };


    const data = {
        userData,
        setUserData,
        addToUserHistory,
        getHistoryOfUser,
        handleRegister,
        handleLogin
    };

    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>
    );
};