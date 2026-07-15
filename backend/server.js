const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const chatRoutes = require("./routes/chatRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
dotenv.config();
const db = require("./config/db");
db.getConnection()
    .then((connection) => {
        console.log("✅ MySQL Connected Successfully");
        connection.release();
    })
    .catch((err) => {
        console.error("❌ MySQL Connection Failed:", err);
    });
const authRoutes = require("./routes/authRoutes");
const documentRoutes = require("./routes/documentRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.get("/", (req, res) => {
    res.json({
        message: "🚀 RAG Document Intelligence System Backend Running Successfully!"
    });
});

const PORT = process.env.PORT || 5000;
console.log("Auth route loaded");
console.log("Document route loaded"); 

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});