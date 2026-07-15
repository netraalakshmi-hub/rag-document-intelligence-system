const fs = require("fs");
const pdf = require("pdf-parse");
const db = require("../config/db");
const { generateEmbedding } = require("../services/embeddingService");

// ============================================
// Upload Document
// ============================================

exports.uploadDocument = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        let content = "";

        // Read TXT File
        if (req.file.mimetype === "text/plain") {

            content = fs.readFileSync(req.file.path, "utf8");

        }

        // Read PDF File
        else if (req.file.mimetype === "application/pdf") {

            const buffer = fs.readFileSync(req.file.path);

            const pdfData = await pdf(buffer);

            content = pdfData.text;

        }

        // Save Document
        const [documentResult] = await db.query(

            `INSERT INTO documents
            (user_id,title,file_name,file_type,file_size)
            VALUES (?,?,?,?,?)`,

            [

                req.user.id,

                req.file.originalname,

                req.file.filename,

                req.file.mimetype,

                req.file.size

            ]

        );

        const documentId = documentResult.insertId;

        // Split into chunks

        const chunkSize = 500;

        const chunks = [];

        for (

            let i = 0;

            i < content.length;

            i += chunkSize

        ) {

            chunks.push(

                content.substring(i, i + chunkSize)

            );

        }

        // Save Chunks + Embeddings

        for (let i = 0; i < chunks.length; i++) {

            const chunk = chunks[i];

            const [chunkResult] = await db.query(

                `INSERT INTO document_chunks
                (document_id,chunk_text,chunk_number)
                VALUES (?,?,?)`,

                [

                    documentId,

                    chunk,

                    i + 1

                ]

            );

            const chunkId = chunkResult.insertId;

            const embedding = await generateEmbedding(chunk);

            await db.query(

                `INSERT INTO document_embeddings
                (chunk_id,embedding)
                VALUES (?,?)`,

                [

                    chunkId,

                    JSON.stringify(embedding)

                ]

            );

        }

        res.status(200).json({

            message: "Document uploaded successfully",

            documentId,

            totalChunks: chunks.length

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};

// ============================================
// Get All Documents
// ============================================

exports.getDocuments = async (req, res) => {

    try {

        const [documents] = await db.query(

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

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};

// ============================================
// Delete Document
// ============================================

exports.deleteDocument = async (req, res) => {

    try {

        const { id } = req.params;

        // Get all chunks belonging to this document
        const [chunks] = await db.query(

            "SELECT chunk_id FROM document_chunks WHERE document_id = ?",

            [id]

        );

        // Delete embeddings
        for (const chunk of chunks) {

            await db.query(

                "DELETE FROM document_embeddings WHERE chunk_id = ?",

                [chunk.chunk_id]

            );

        }

        // Delete chunks
        await db.query(

            "DELETE FROM document_chunks WHERE document_id = ?",

            [id]

        );

        // Delete document
        await db.query(

            "DELETE FROM documents WHERE document_id = ? AND user_id = ?",

            [

                id,

                req.user.id

            ]

        );

        res.status(200).json({

            message: "Document deleted successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};