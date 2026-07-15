import React, { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import ChatHeader from "../components/chat/ChatHeader";
import DocumentSelector from "../components/chat/DocumentSelector";
import ChatMessages from "../components/chat/ChatMessages";
import ChatInput from "../components/chat/ChatInput";

import api from "../services/api";

import "../styles/Chat.css";

const Chat = () => {

    const [documents, setDocuments] = useState([]);

    const [selectedDocument, setSelectedDocument] = useState("");

    const [question, setQuestion] = useState("");

    const [messages, setMessages] = useState([]);

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        fetchDocuments();

    }, []);

    useEffect(() => {

        if (selectedDocument) {

            loadChatHistory();

        } else {

            setMessages([]);

        }

    }, [selectedDocument]);

    const fetchDocuments = async () => {

        try {

            const res = await api.get("/documents");

            setDocuments(res.data.documents);

        }

        catch (error) {

            console.log(error);

        }

    };

    const loadChatHistory = async () => {

        try {

            const res = await api.get(
                `/chat/history/${selectedDocument}`
            );

            const formattedMessages = [];

            res.data.history.forEach(chat => {

                formattedMessages.push({

                    sender: "user",

                    text: chat.question

                });

                formattedMessages.push({

                    sender: "bot",

                    text: chat.answer

                });

            });

            setMessages(formattedMessages);

        }

        catch (error) {

            console.log(error);

        }

    };

    const sendMessage = async () => {

        if (!selectedDocument) {

            alert("Please select a document.");

            return;

        }

        if (!question.trim()) {

            return;

        }

        const currentQuestion = question;

        setMessages(prev => [

            ...prev,

            {

                sender: "user",

                text: currentQuestion

            }

        ]);

        setQuestion("");

        setLoading(true);

        try {

            const res = await api.post("/chat/ask", {

                documentId: selectedDocument,

                question: currentQuestion

            });

            setMessages(prev => [

                ...prev,

                {

                    sender: "bot",

                    text: res.data.answer

                }

            ]);

        }

        catch (error) {

            console.log(error);

            setMessages(prev => [

                ...prev,

                {

                    sender: "bot",

                    text: "Unable to generate AI response."

                }

            ]);

        }

        setLoading(false);

    };

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-main">

                <Navbar />

                <div className="chat-page">

                    <ChatHeader />

                    <DocumentSelector

                        documents={documents}

                        selectedDocument={selectedDocument}

                        setSelectedDocument={setSelectedDocument}

                    />

                    <ChatMessages

                        messages={messages}

                        loading={loading}

                    />

                    <ChatInput

                        question={question}

                        setQuestion={setQuestion}

                        sendMessage={sendMessage}

                    />

                </div>

            </div>

        </div>

    );

};

export default Chat;