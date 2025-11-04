import React from "react";
import "./PostCard.css";
import PostActions from "./PostActions";

const PostCard = ({ author, time, title, content, image }) => {
  return (
    <div className="post-card">
      {/* Header Section - Avatar + Author Info */}
      <div className="post-header">
        <img
          src="https://randomuser.me/api/portraits/women/68.jpg"
          alt={author}
          className="post-avatar"
        />
        <div className="post-info">
          <h4 className="post-author">{author}</h4>
          <p className="post-time">{time}</p>
        </div>
      </div>

      {/* Post Content Section */}
      <div className="post-body">
        <h3 className="post-title">{title}</h3>
        <p className="post-content">{content}</p>

        {/* Conditional Image Rendering */}
        {image && <img src={image} alt="Post" className="post-image" />}
      </div>

      {/* Action Buttons (Like, Comment, Share etc.) */}
      <PostActions />
    </div>
  );
};

export default PostCard;
