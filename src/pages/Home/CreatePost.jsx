import React from "react";
import "./HomePage.css";

const CreatePost = () => {
  return (
    <div className="create-post">
      <div className="create-post-header">
        <img
        src="https://randomuser.me/api/portraits/women/44.jpg"alt="user"
        className="create-avatar"
      />
      <h3 className="create-heading">Create Post</h3>
      </div>
      <input type="text" placeholder="What's on your mind?" className="create-input" />
    </div>
  );
};

export default CreatePost;
