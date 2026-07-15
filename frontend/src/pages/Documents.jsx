import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "../styles/Documents.css";

const Documents = () => {

    const [documents, setDocuments] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        fetchDocuments();

    }, []);

    const fetchDocuments = async () => {

        try {

            const res = await api.get("/documents");

            setDocuments(res.data.documents);

        } catch (error) {

            console.log(error);

        }

    };

    const deleteDocument = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this document?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(`/documents/${id}`);

            alert("Document Deleted Successfully");

            fetchDocuments();

        } catch (error) {

            console.log(error);

            alert("Failed to delete document");

        }

    };

    const filteredDocuments = documents.filter((doc) =>
        doc.title.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-main">

                <Navbar />

                <div className="documents-page">

                    <div className="documents-header">

                        <h1>Documents</h1>

                        <input
                            type="text"
                            placeholder="Search documents..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <div className="documents-table">

                        <table>

                            <thead>

                                <tr>

                                    <th>Title</th>

                                    <th>Type</th>

                                    <th>Size</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    filteredDocuments.length === 0 ?

                                        (

                                            <tr>

                                                <td colSpan="4">

                                                    No Documents Found

                                                </td>

                                            </tr>

                                        )

                                        :

                                        filteredDocuments.map((doc) => (

                                            <tr key={doc.document_id}>

                                                <td>{doc.title}</td>

                                                <td>{doc.file_type}</td>

                                                <td>
                                                    {(doc.file_size / 1024).toFixed(2)} KB
                                                </td>

                                                <td>

                                                    <button
                                                        className="delete-btn"
                                                        onClick={() =>
                                                            deleteDocument(doc.document_id)
                                                        }
                                                    >
                                                        Delete
                                                    </button>

                                                </td>

                                            </tr>

                                        ))

                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Documents;