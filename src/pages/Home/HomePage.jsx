import React from "react";
import "./HomePage.css";
import CreatePost from "./CreatePost";
import PostCard from "../../components/PostCard/PostCard";
import NotificationPanel from "../../components/NotificationPanel/NotificationPanel";

const HomePage = () => {
  return (
    <div className="home-container">
      <div className="home-layout">
        {/* Feed Section */}
        <main className="home-feed">
          <CreatePost />
          <PostCard
            author="Sarah Parker"
            time="5 hours ago"
            title="New Features Released"
            content="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."
            image="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=60"
          />
          <PostCard
            author="John Doe"
            time="1 day ago"
            title="UI Design Trends in 2024"
            content="Check out the latest modern design patterns you should use in your next project."
          />
        </main>

        {/* Right side notifications */}
        <aside className="home-right-panel">
          <NotificationPanel />
        </aside>
      </div>
    </div>
  );
};

export default HomePage;
