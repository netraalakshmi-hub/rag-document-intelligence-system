import React, { useRef, useState } from "react";
import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/Upload.css";

const Upload = () => {

    const inputRef = useRef();

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleFile = (e) => {

        const selectedFile = e.target.files[0];

        if (selectedFile) {
            setFile(selectedFile);
        }

    };

    const uploadDocument = async () => {

        if (!file) {

            alert("Please choose a file");

            return;

        }

        try {

            setLoading(true);

            const formData = new FormData();

            formData.append("document", file);

            const res = await api.post(
                "/documents/upload",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            setMessage(res.data.message);

            setLoading(false);

        } catch (error) {

            console.log(error);

            setLoading(false);

            alert("Upload Failed");

        }

    };

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-main">

                <Navbar />

                <div className="upload-page">

                    <h1>Upload Documents</h1>

                    <p>
                        Upload PDF, DOCX or TXT files for AI analysis.
                    </p>

                    <div
                        className="upload-box"
                        onClick={() => inputRef.current.click()}
                    >

                        <h2>📄</h2>

                        <h3>Drag & Drop Files</h3>

                        <p>
                            or click to browse
                        </p>

                        <input
                            type="file"
                            hidden
                            ref={inputRef}
                            accept=".pdf,.txt,.doc,.docx"
                            onChange={handleFile}
                        />

                    </div>

                    {

                        file && (

                            <div className="selected-file">

                                <strong>Selected File:</strong>

                                <br />

                                {file.name}

                            </div>

                        )

                    }

                    <button
                        className="upload-btn"
                        onClick={uploadDocument}
                    >

                        {

                            loading

                                ? "Uploading..."

                                : "Upload Document"

                        }

                    </button>

                    {

                        message && (

                            <div className="success-box">

                                {message}

                            </div>

                        )

                    }

                </div>

            </div>

        </div>

    );

};

export default Upload;