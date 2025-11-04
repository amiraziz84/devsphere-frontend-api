import React from "react";
import "./Sidebar.css";
import SidebarItem from "./SidebarItem";

function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? "show" : ""}`} onClick={toggleSidebar}></div>

      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        
        <ul className="sidebar-menu">
          <SidebarItem label="Home" />
          <SidebarItem label="Discussions" />
          <SidebarItem label="My Posts" />
          <SidebarItem label="Suggested Tags" />
        </ul>
      </div>
    </>
  );
}

export default Sidebar;
