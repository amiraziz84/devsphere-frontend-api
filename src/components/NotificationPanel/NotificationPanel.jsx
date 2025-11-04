import React from "react";
import "./NotificationPanel.css";
import NotificationItem from "./NotificationItem";

const NotificationPanel = () => {
  return (
    <div className="notifications">
      <h3>Notifications</h3>
      <NotificationItem text="Emily mentioned you in a comment" time="Just now" />
      <NotificationItem text="Steve replied to your post" time="10 minutes ago" />
      <NotificationItem text="System updates available" time="1 hour ago" />

      <div className="filter-section">
        <h4>Filter</h4>
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Mentions</button>
        <button className="filter-btn">Replies</button>
      </div>
    </div>
  );
};

export default NotificationPanel;
