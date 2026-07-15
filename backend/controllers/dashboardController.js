const db = require("../config/db");

// ===============================
// Dashboard Statistics
// ===============================

exports.getDashboardStats = async (req, res) => {

    try {

        // Total Documents
        const [docCount] = await db.query(
            `SELECT COUNT(*) AS totalDocuments
             FROM documents
             WHERE user_id = ?`,
            [req.user.id]
        );

        // Total Storage
        const [storage] = await db.query(
            `SELECT SUM(file_size) AS totalStorage
             FROM documents
             WHERE user_id = ?`,
            [req.user.id]
        );

        // Recent Documents
        const [recentDocuments] = await db.query(
            `SELECT
                document_id,
                title,
                file_type,
                file_size
             FROM documents
             WHERE user_id = ?
             ORDER BY document_id DESC
             LIMIT 5`,
            [req.user.id]
        );

        res.status(200).json({

            totalDocuments: docCount[0].totalDocuments,

            totalStorage:
                storage[0].totalStorage || 0,

            recentDocuments

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });

    }

};