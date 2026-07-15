import React from "react";

const RecentDocuments = () => {

    const documents = [
        "Resume.pdf",
        "Research Paper.pdf",
        "Project Report.pdf",
        "Machine Learning Notes.pdf"
    ];

    return (

        <div className="dashboard-card">

            <h2>Recent Documents</h2>

            <ul className="document-list">

                {

                    documents.map((doc,index)=>(

                        <li key={index}>

                            📄 {doc}

                        </li>

                    ))

                }

            </ul>

        </div>

    );

};

export default RecentDocuments;