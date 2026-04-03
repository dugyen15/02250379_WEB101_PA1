import React, { useState } from 'react';
import TopNav from './components/TopNav';
import StoryBar from './components/StoryBar';
import PostCard from './components/PostCard';
import BottomNav from './components/BottomNav';
import CreatePostModal from './components/CreatePostModal';
import { postsData } from './data/instagramData';
import './App.css';
import './styles/instagram.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [posts, setPosts] = useState(postsData);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);

  const handleCreatePost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleNotificationClick = () => {
    setNotificationCount(0);
  };

  return (
    <div className="app">
      <div className="instagram-container">
        <TopNav 
          activeTab={activeTab}
          onNotificationClick={handleNotificationClick}
        />
        
        <div className="main-content">
          {activeTab === 'home' && (
            <>
              <StoryBar />
              <div className="posts-feed">
                {posts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </>
          )}
          
          {activeTab === 'search' && (
            <div className="search-tab">
              <input type="text" placeholder="Search" className="search-input" />
              <div className="search-grid">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="search-item">📷 Image {i}</div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'notifications' && (
            <div className="notifications-tab">
              <h3>Activity</h3>
              <div className="notification-list">
                <div className="notification">💚 Someone liked your post</div>
                <div className="notification">💬 New comment on your photo</div>
                <div className="notification">👥 New follower</div>
              </div>
            </div>
          )}
          
          {activeTab === 'profile' && (
            <div className="profile-tab">
              <div className="profile-header">
                <img src="https://randomuser.me/api/portraits/women/1.jpg" alt="Profile" className="profile-avatar-large" />
                <div className="profile-stats">
                  <div><strong>150</strong><span>posts</span></div>
                  <div><strong>1,234</strong><span>followers</span></div>
                  <div><strong>567</strong><span>following</span></div>
                </div>
              </div>
              <div className="profile-bio">
                <strong>Sarah Johnson</strong>
                <p>Digital creator | Travel enthusiast ✈️</p>
              </div>
            </div>
          )}
        </div>
        
        <BottomNav 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onCreatePost={() => setShowCreateModal(true)}
        />
        
        {showCreateModal && (
          <CreatePostModal 
            onClose={() => setShowCreateModal(false)}
            onCreate={handleCreatePost}
          />
        )}
      </div>
    </div>
  );
}

export default App;