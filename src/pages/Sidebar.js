import React from "react";
import "./Sidebar.css";
import { FaHome, FaBook, FaChartLine, FaUser } from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">STEM</h2>
      <nav className="sidebar-links">
        <a href="/dashboard"><FaHome /> Dashboard</a>
        <a href="/my-courses"><FaBook /> My Courses</a>
        <a href="/progress"><FaChartLine /> Progress</a>
        <a href="/profile"><FaUser /> Profile</a>
      </nav>
    </aside>
  );
};

export default Sidebar;
