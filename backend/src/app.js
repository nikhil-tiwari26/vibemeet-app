import express from "express";
import { createServer } from "node:http";
import mongoose from "mongoose";
import cors from "cors";
import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/user.routes.js";
const app = express();

const server = createServer(app);
const io = connectToSocket(server)
app.set("port", (process.env.PORT || 5000))
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));
// app.get("/", (req, res) => {
//     return res.json({ "hello": "World" })

// });

app.use("/api/v1/users", userRoutes);
const start = async () => {
    try {
        const connectionDb = await mongoose.connect("mongodb+srv://tripathimunna928_db_user:7rpWLzvJaMVdOo7f@cluster0.qahkhro.mongodb.net/?appName=Cluster0")
        console.log(`MONGO CONNECTED DB Host: ${connectionDb.connection.host}`)
        const PORT = app.get("port");

        server.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.log(error);
    }
};

start();
