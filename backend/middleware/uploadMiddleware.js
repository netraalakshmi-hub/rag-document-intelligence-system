const multer = require("multer");
const path = require("path");
const fs = require("fs");

/* =========================================
   CREATE UPLOADS FOLDER
========================================= */

const uploadDirectory = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, {
        recursive: true
    });
}

/* =========================================
   STORAGE
========================================= */

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, uploadDirectory);

    },

    filename: (req, file, cb) => {

        const extension = path.extname(
            file.originalname
        );

        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1E9) +
            extension;

        cb(null, uniqueName);

    }

});

/* =========================================
   ALLOWED FILE TYPES
========================================= */

const allowedExtensions = [
    ".pdf",
    ".doc",
    ".docx",
    ".txt",
    ".xls",
    ".xlsx",
    ".jpg",
    ".jpeg",
    ".png"
];

/* =========================================
   FILE FILTER
========================================= */

const fileFilter = (req, file, cb) => {

    const extension = path
        .extname(file.originalname)
        .toLowerCase();

    if (allowedExtensions.includes(extension)) {

        return cb(null, true);

    }

    cb(
        new Error(
            "Only PDF, DOC, DOCX, TXT, XLS, XLSX, JPG, JPEG and PNG files are allowed"
        )
    );

};

/* =========================================
   MULTER CONFIGURATION
========================================= */

const upload = multer({

    storage: storage,

    fileFilter: fileFilter,

    limits: {

        fileSize: 10 * 1024 * 1024

    }

});

module.exports = upload;