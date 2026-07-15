import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
    FaUserCircle,
    FaRobot,
    FaDatabase,
    FaShieldAlt,
    FaSignOutAlt,
    FaPalette
} from "react-icons/fa";

import "../styles/Settings.css";

const Settings = () => {

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "/login";

    };

    return (

        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-main">

                <Navbar />

                <div className="settings-page">

                    <h1>⚙️ Settings</h1>

                    <div className="settings-grid">

                        <div className="settings-card">

                            <h2><FaUserCircle /> Profile</h2>

                            <p><strong>Name :</strong> {user?.name || "User"}</p>

                            <p><strong>Email :</strong> {user?.email || "-"}</p>

                        </div>

                        <div className="settings-card">

                            <h2><FaRobot /> AI Configuration</h2>

                            <p>Llama 3.2</p>

                            <p>Embedding : nomic-embed-text</p>

                        </div>

                        <div className="settings-card">

                            <h2><FaDatabase /> System</h2>

                            <p>Frontend : React</p>

                            <p>Backend : Node.js + Express</p>

                            <p>Database : MySQL</p>

                        </div>

                        <div className="settings-card">

                            <h2><FaPalette /> Appearance</h2>

                            <p>Light Theme</p>

                            <small>Dark Mode Coming Soon</small>

                        </div>

                        <div className="settings-card">

                            <h2><FaShieldAlt /> Security</h2>

                            <p>Password Protected</p>

                            <small>Change Password Coming Soon</small>

                        </div>

                        <div
                            className="settings-card logout-card"
                            onClick={logout}
                        >

                            <h2><FaSignOutAlt /> Logout</h2>

                            <p>Sign out of your account</p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Settings;