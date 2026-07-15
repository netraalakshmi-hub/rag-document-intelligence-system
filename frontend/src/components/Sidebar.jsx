import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
    FaHome,
    FaUpload,
    FaComments,
    FaFileAlt,
    FaCog,
    FaSignOutAlt
} from "react-icons/fa";

import "../styles/Sidebar.css";

const Sidebar = () => {

    const location = useLocation();

    const menu = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <FaHome />
        },
        {
            name: "Upload Documents",
            path: "/upload",
            icon: <FaUpload />
        },
        {
            name: "AI Chat",
            path: "/chat",
            icon: <FaComments />
        },
        {
            name: "Documents",
            path: "/documents",
            icon: <FaFileAlt />
        },
        {
            name: "Settings",
            path: "/settings",
            icon: <FaCog />
        }
    ];

    return (

        <div className="sidebar">

            <div className="logo">

                🤖 RAG AI

            </div>

            <div className="menu">

                {

                    menu.map((item) => (

                        <Link
                            key={item.path}
                            to={item.path}
                            className={
                                location.pathname === item.path
                                    ? "menu-item active"
                                    : "menu-item"
                            }
                        >

                            <span>{item.icon}</span>

                            {item.name}

                        </Link>

                    ))

                }

            </div>

            <button className="logout-btn">

                <FaSignOutAlt />

                Logout

            </button>

        </div>

    );

};

export default Sidebar;