import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import Sidebar from "../Sidebar/Sidebar";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="navbar">
        {/* Left Side */}
        <div className="navbar-left">
          <FaBars className="menu-icon" onClick={toggleSidebar} />
          <h1 className="navbar-title">DevSphere</h1>
        </div>

        {/* Right Side Buttons */}
        <div className="navbar-right">
          <a href="#" className="nav-btn">Home</a>
          <a href="#" className="nav-btn">Discussions</a>
          <a href="#" className="nav-btn">My Posts</a>
        </div>
         {/* Right Side (optional / empty for now) */}
          <div className="navbar-right"></div>
      </nav>

      {/* Sidebar */}
      <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />

    </>
  );
}

export default Navbar;
