const express = require("express");
const router = express.Router();

const {
    askQuestion,
    getChatHistory
} = require("../controllers/chatController");

const authMiddleware = require("../middleware/authMiddleware");

// Ask AI
router.post(
    "/ask",
    authMiddleware,
    askQuestion
);

// Get Chat History
router.get(
    "/history/:documentId",
    authMiddleware,
    getChatHistory
);

module.exports = router;