import React from "react";

const NotificationItem = ({ text, time }) => {
  return (
    <div className="notification-item">
      <p>{text}</p>
      <span>{time}</span>
    </div>
  );
};

export default NotificationItem;
