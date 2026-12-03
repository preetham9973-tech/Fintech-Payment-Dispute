// import React from "react";
import { Link } from "react-router-dom";

import {
  FaWallet,
  FaBell,
  FaMoon,
  FaCog,
  FaUserCircle,
  FaSearch,
  FaChevronDown,
  FaBars,
} from "react-icons/fa";

import  "../Styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* LEFT SECTION - LOGO */}
      <div className="navbar-left">

        <Link to="/dashboard" className="navbar-logo">
          <div className="logo-icon">
            <FaWallet />
          </div>

          <span>PayFlow</span>
        </Link>

      </div>


      {/* RIGHT SECTION */}
      <div className="navbar-right">

        {/* SEARCH */}
        <div className="navbar-search">
          <FaSearch />
          <input
            type="text"
            placeholder="Search anything..."
          />
        </div>

        {/* DARK MODE */}
        <button className="navbar-icon" title="Dark Mode">
          <FaMoon />
        </button>

        {/* NOTIFICATIONS */}
        <button className="navbar-icon notification" title="Notifications">
          <FaBell />
          <span className="notification-dot"></span>
        </button>

        {/* SETTINGS */}
        <Link to="/settings" className="navbar-icon" title="Settings">
          <FaCog />
        </Link>

        {/* PROFILE */}
        <Link to="/profile" className="navbar-profile">

          <div className="profile-avatar">
            <FaUserCircle />
          </div>

          <div className="profile-info">
            <span className="profile-name">Admin User</span>
            <span className="profile-role">Administrator</span>
          </div>

          <FaChevronDown className="profile-arrow" />

        </Link>

        {/* MOBILE MENU */}
        <button className="mobile-menu">
          <FaBars />
        </button>

      </div>

    </nav>
  );
}

export default Navbar;