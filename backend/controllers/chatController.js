const asyncHandler = require("express-async-handler");
const db = require("../config/db");
const { generateEmbedding } = require("../services/embeddingService");
const { generateAnswer } = require("../services/chatService");
const similarity = require("compute-cosine-similarity");

// ==========================================
// Ask AI Question
// ==========================================

const askQuestion = asyncHandler(async (req, res) => {

    const { question, documentId } = req.body;

    if (!question) {
        return res.status(400).json({
            message: "Question is required"
        });
    }

    if (!documentId) {
        return res.status(400).json({
            message: "Document is required"
        });
    }

    try {

        // Generate embedding
        const questionEmbedding = await generateEmbedding(question);

        // Fetch chunks of selected document
        const [chunks] = await db.query(

            `
            SELECT
                dc.chunk_id,
                dc.chunk_text,
                de.embedding
            FROM document_chunks dc
            JOIN document_embeddings de
            ON dc.chunk_id = de.chunk_id
            WHERE dc.document_id = ?
            `,

            [documentId]

        );

        if (chunks.length === 0) {

            return res.status(404).json({

                message: "No chunks found."

            });

        }

        // Calculate cosine similarity
        const scoredChunks = chunks.map(chunk => {

            const embedding = JSON.parse(chunk.embedding);

            return {

                chunk_text: chunk.chunk_text,

                score: similarity(questionEmbedding, embedding) || 0

            };

        });

        // Sort by similarity
        scoredChunks.sort((a, b) => b.score - a.score);

        // Top 3 chunks
        const topChunks = scoredChunks.slice(0, 3);

        // Build context
        const context = topChunks
            .map(chunk => chunk.chunk_text)
            .join("\n\n");

        // Generate AI answer
        const answer = await generateAnswer(context, question);

        // Save chat history
        await db.query(

            `
            INSERT INTO chat_history
            (user_id, document_id, question, answer)
            VALUES (?, ?, ?, ?)
            `,

            [

                req.user.id,

                documentId,

                question,

                answer

            ]

        );

        return res.status(200).json({

            question,

            answer,

            retrievedChunks: topChunks.length

        });

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            message: "Error while answering question.",

            error: error.message

        });

    }

});

// ==========================================
// Get Chat History
// ==========================================

const getChatHistory = asyncHandler(async (req, res) => {

    const { documentId } = req.params;

    const [history] = await db.query(

        `
        SELECT
            question,
            answer,
            created_at
        FROM chat_history
        WHERE user_id = ?
        AND document_id = ?
        ORDER BY created_at ASC
        `,

        [

            req.user.id,

            documentId

        ]

    );

    res.status(200).json({

        history

    });

});

module.exports = {

    askQuestion,

    getChatHistory

};