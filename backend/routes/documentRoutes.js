const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
    uploadDocument,
    getDocuments,
    deleteDocument
} = require("../controllers/documentController");

const authMiddleware = require("../middleware/authMiddleware");

// Upload Document
router.post(
    "/upload",
    authMiddleware,
    upload.single("document"),
    uploadDocument
);

// Get All Documents
router.get(
    "/",
    authMiddleware,
    getDocuments
);

// Delete Document
router.delete(
    "/:id",
    authMiddleware,
    deleteDocument
);

module.exports = router;