import React, { useEffect, useState } from "react";
import {
    FaFileAlt,
    FaRobot,
    FaDatabase,
    FaUsers
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/dashboard/StatCard";

import api from "../services/api";

import "../styles/Dashboard.css";

const Dashboard = () => {

    const navigate = useNavigate();

    const [stats, setStats] = useState({

        totalDocuments: 0,

        totalStorage: 0,

        recentDocuments: []

    });

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const res = await api.get("/dashboard/stats");

            setStats(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-main">

                <Navbar />

                <div className="dashboard-content">

                    {/* =========================
                        WELCOME
                    ========================= */}

                    <div className="welcome-section">

                        <h1>
                            Welcome Back 👋
                        </h1>

                        <p>
                            Manage your AI Document Intelligence System from one place.
                        </p>

                    </div>


                    {/* =========================
                        STATISTICS
                    ========================= */}

                    <div className="stats-grid">

                        <StatCard
                            title="Documents"
                            value={stats.totalDocuments}
                            icon={<FaFileAlt />}
                            color="#8B5CF6"
                        />

                        <StatCard
                            title="AI Chats"
                            value="0"
                            icon={<FaRobot />}
                            color="#A855F7"
                        />

                        <StatCard
                            title="Storage"
                            value={`${(
                                stats.totalStorage /
                                (1024 * 1024)
                            ).toFixed(2)} MB`}
                            icon={<FaDatabase />}
                            color="#C084FC"
                        />

                        <StatCard
                            title="Users"
                            value="1"
                            icon={<FaUsers />}
                            color="#7C3AED"
                        />

                    </div>


                    {/* =========================
                        DASHBOARD ROW
                    ========================= */}

                    <div className="dashboard-row">


                        {/* QUICK ACTIONS */}

                        <div className="dashboard-card">

                            <h2>
                                Quick Actions
                            </h2>

                            <button
                                className="primary-btn"
                                onClick={() => navigate("/upload")}
                            >
                                📤 Upload Document
                            </button>

                            <button
                                className="secondary-btn"
                                onClick={() => navigate("/chat")}
                            >
                                🤖 Open AI Chat
                            </button>

                        </div>


                        {/* RECENT DOCUMENTS */}

                        <div className="dashboard-card">

                            <h2>
                                Recent Documents
                            </h2>

                            <ul className="document-list">

                                {
                                    stats.recentDocuments.length === 0
                                        ? (

                                            <li>
                                                No Documents Uploaded
                                            </li>

                                        )
                                        : (

                                            stats.recentDocuments.map(
                                                (doc) => (

                                                    <li
                                                        key={
                                                            doc.document_id
                                                        }
                                                    >
                                                        {doc.title}
                                                    </li>

                                                )
                                            )

                                        )
                                }

                            </ul>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Dashboard;