import React from "react";
import { FaHome, FaComments, FaPenFancy, FaTags } from "react-icons/fa";

function SidebarItem({ label }) {
  let icon;

  switch (label) {
    case "Home":
      icon = <FaHome className="sidebar-icon" />;
      break;
    case "Discussions":
      icon = <FaComments className="sidebar-icon" />;
      break;
    case "My Posts":
      icon = <FaPenFancy className="sidebar-icon" />;
      break;
    case "Suggested Tags":
      icon = <FaTags className="sidebar-icon" />;
      break;
    default:
      icon = null;
  }

  return (
    <li className="sidebar-item">
      <a href="#">
        {icon}
        <span className="sidebar-label">{label}</span>
      </a>
    </li>
  );
}

export default SidebarItem;
