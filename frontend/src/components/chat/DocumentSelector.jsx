import React from "react";
import { FaFileAlt } from "react-icons/fa";

const DocumentSelector = ({
    documents,
    selectedDocument,
    setSelectedDocument
}) => {

    return (

        <div className="document-selector">

            <label>

                <FaFileAlt />

                Select Document

            </label>

            <div className="select-wrapper">

                <select
                    value={selectedDocument}
                    onChange={(e)=>setSelectedDocument(e.target.value)}
                >

                    <option value="">
                        Choose a document
                    </option>

                    {

                        documents.map((doc)=>(

                            <option
                                key={doc.document_id}
                                value={doc.document_id}
                            >

                                📄 {doc.title}

                            </option>

                        ))

                    }

                </select>

            </div>

        </div>

    );

};

export default DocumentSelector;