const fs = require("fs");
const path = require("path");

const pdf = require("pdf-parse");
const mammoth = require("mammoth");
const XLSX = require("xlsx");
const Tesseract = require("tesseract.js");

const db = require("../config/db");

const {
    generateEmbedding
} = require("../services/embeddingService");


// ============================================
// EXTRACT TEXT FROM FILE
// ============================================

const extractText = async (file) => {

    const filePath = file.path;

    const extension = path
        .extname(file.originalname)
        .toLowerCase();


    // ========================================
    // TXT
    // ========================================

    if (extension === ".txt") {

        return fs.readFileSync(
            filePath,
            "utf8"
        );

    }


    // ========================================
    // PDF
    // ========================================

    if (extension === ".pdf") {

        const buffer = fs.readFileSync(
            filePath
        );

        const pdfData = await pdf(buffer);

        return pdfData.text || "";

    }


    // ========================================
    // WORD DOCX
    // ========================================

    if (extension === ".docx") {

        const result = await mammoth.extractRawText({

            path: filePath

        });

        return result.value || "";

    }


    // ========================================
    // EXCEL XLS / XLSX
    // ========================================

    if (
        extension === ".xlsx" ||
        extension === ".xls"
    ) {

        const workbook = XLSX.readFile(
            filePath
        );

        let excelText = "";


        workbook.SheetNames.forEach(
            (sheetName) => {

                const sheet =
                    workbook.Sheets[sheetName];

                const sheetText =
                    XLSX.utils.sheet_to_csv(
                        sheet
                    );

                excelText +=
                    `\nSheet: ${sheetName}\n`;

                excelText += sheetText;

                excelText += "\n";

            }
        );


        return excelText;

    }


    // ========================================
    // IMAGE OCR
    // ========================================

    if (
        extension === ".jpg" ||
        extension === ".jpeg" ||
        extension === ".png"
    ) {

        console.log(
            "Starting OCR for:",
            file.originalname
        );


        const result =
            await Tesseract.recognize(

                filePath,

                "eng",

                {

                    logger: (info) => {

                        if (
                            info.status ===
                            "recognizing text"
                        ) {

                            console.log(
                                `OCR Progress: ${Math.round(
                                    info.progress * 100
                                )}%`
                            );

                        }

                    }

                }

            );


        return result.data.text || "";

    }


    // ========================================
    // UNSUPPORTED
    // ========================================

    throw new Error(
        "Unsupported file format"
    );

};


// ============================================
// UPLOAD DOCUMENT
// ============================================

exports.uploadDocument = async (req, res) => {

    try {

        // ====================================
        // CHECK FILE
        // ====================================

        if (!req.file) {

            return res.status(400).json({

                message:
                    "No file uploaded"

            });

        }


        console.log(
            "Uploaded file:",
            req.file.originalname
        );


        // ====================================
        // EXTRACT TEXT
        // ====================================

        const content =
            await extractText(
                req.file
            );


        // ====================================
        // CHECK EXTRACTED CONTENT
        // ====================================

        if (!content || !content.trim()) {

            return res.status(400).json({

                message:
                    "Could not extract readable text from this document."

            });

        }


        console.log(
            "Text extracted successfully."
        );

        console.log(
            "Text length:",
            content.length
        );


        // ====================================
        // SAVE DOCUMENT
        // ====================================

        const [
            documentResult
        ] = await db.query(

            `INSERT INTO documents
            (
                user_id,
                title,
                file_name,
                file_type,
                file_size
            )
            VALUES (?,?,?,?,?)`,

            [

                req.user.id,

                req.file.originalname,

                req.file.filename,

                req.file.mimetype,

                req.file.size

            ]

        );


        const documentId =
            documentResult.insertId;


        // ====================================
        // SPLIT INTO CHUNKS
        // ====================================

        const chunkSize = 500;

        const chunks = [];


        for (
            let i = 0;
            i < content.length;
            i += chunkSize
        ) {

            const chunk =
                content
                    .substring(
                        i,
                        i + chunkSize
                    )
                    .trim();


            if (chunk.length > 0) {

                chunks.push(chunk);

            }

        }


        console.log(
            "Total chunks:",
            chunks.length
        );


        // ====================================
        // SAVE CHUNKS + EMBEDDINGS
        // ====================================

        for (
            let i = 0;
            i < chunks.length;
            i++
        ) {

            const chunk =
                chunks[i];


            // -------------------------------
            // INSERT CHUNK
            // -------------------------------

            const [
                chunkResult
            ] = await db.query(

                `INSERT INTO document_chunks
                (
                    document_id,
                    chunk_text,
                    chunk_number
                )
                VALUES (?,?,?)`,

                [

                    documentId,

                    chunk,

                    i + 1

                ]

            );


            const chunkId =
                chunkResult.insertId;


            // -------------------------------
            // GENERATE EMBEDDING
            // -------------------------------

            const embedding =
                await generateEmbedding(
                    chunk
                );


            // -------------------------------
            // SAVE EMBEDDING
            // -------------------------------

            await db.query(

                `INSERT INTO document_embeddings
                (
                    chunk_id,
                    embedding
                )
                VALUES (?,?)`,

                [

                    chunkId,

                    JSON.stringify(
                        embedding
                    )

                ]

            );

        }


        // ====================================
        // SUCCESS
        // ====================================

        res.status(200).json({

            message:
                "Document uploaded successfully",

            documentId,

            totalChunks:
                chunks.length

        });

    }


    catch (error) {

        console.error(
            "Upload Error:",
            error
        );


        res.status(500).json({

            message:
                error.message

        });

    }

};


// ============================================
// GET ALL DOCUMENTS
// ============================================

exports.getDocuments = async (
    req,
    res
) => {

    try {

        const [
            documents
        ] = await db.query(

            `SELECT
                document_id,
                title,
                file_name,
                file_type,
                file_size
            FROM documents
            WHERE user_id = ?
            ORDER BY document_id DESC`,

            [

                req.user.id

            ]

        );


        res.status(200).json({

            documents

        });

    }


    catch (error) {

        console.error(
            "Get Documents Error:",
            error
        );


        res.status(500).json({

            message:
                error.message

        });

    }

};


// ============================================
// DELETE DOCUMENT
// ============================================

exports.deleteDocument = async (
    req,
    res
) => {

    try {

        const {
            id
        } = req.params;


        // ====================================
        // CHECK DOCUMENT BELONGS TO USER
        // ====================================

        const [
            documents
        ] = await db.query(

            `SELECT
                document_id,
                file_name
            FROM documents
            WHERE document_id = ?
            AND user_id = ?`,

            [

                id,

                req.user.id

            ]

        );


        if (
            documents.length === 0
        ) {

            return res.status(404).json({

                message:
                    "Document not found"

            });

        }


        const fileName =
            documents[0].file_name;


        // ====================================
        // GET CHUNKS
        // ====================================

        const [
            chunks
        ] = await db.query(

            `SELECT chunk_id
             FROM document_chunks
             WHERE document_id = ?`,

            [

                id

            ]

        );


        // ====================================
        // DELETE EMBEDDINGS
        // ====================================

        for (
            const chunk of chunks
        ) {

            await db.query(

                `DELETE FROM document_embeddings
                 WHERE chunk_id = ?`,

                [

                    chunk.chunk_id

                ]

            );

        }


        // ====================================
        // DELETE CHAT HISTORY
        // ====================================

        await db.query(

            `DELETE FROM chat_history
             WHERE document_id = ?`,

            [

                id

            ]

        );


        // ====================================
        // DELETE CHUNKS
        // ====================================

        await db.query(

            `DELETE FROM document_chunks
             WHERE document_id = ?`,

            [

                id

            ]

        );


        // ====================================
        // DELETE DOCUMENT
        // ====================================

        await db.query(

            `DELETE FROM documents
             WHERE document_id = ?
             AND user_id = ?`,

            [

                id,

                req.user.id

            ]

        );


        // ====================================
        // DELETE PHYSICAL FILE
        // ====================================

        if (fileName) {

            const filePath =
                path.join(
                    __dirname,
                    "../uploads",
                    fileName
                );


            if (
                fs.existsSync(filePath)
            ) {

                fs.unlinkSync(
                    filePath
                );

            }

        }


        // ====================================
        // SUCCESS
        // ====================================

        res.status(200).json({

            message:
                "Document deleted successfully"

        });

    }


    catch (error) {

        console.error(
            "Delete Document Error:",
            error
        );


        res.status(500).json({

            message:
                error.message

        });

    }

};