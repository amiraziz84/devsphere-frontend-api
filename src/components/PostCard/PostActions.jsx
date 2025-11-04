import React from "react";
import { FaHeart, FaCommentDots, FaShareAlt } from "react-icons/fa";
import "./PostCard.css";

const PostActions = () => {
  return (
    <div className="post-actions">
      <button className="action-btn">
        <FaHeart /> Like
      </button>
      <button className="action-btn">
        <FaCommentDots /> Comment
      </button>
      <button className="action-btn">
        <FaShareAlt /> Share
      </button>
    </div>
  );
};

export default PostActions;
