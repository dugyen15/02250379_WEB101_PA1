import React, { useState } from 'react';
import { FaInstagram, FaHeart, FaPaperPlane, FaArrowLeft } from 'react-icons/fa';

const TopNav = ({ activeTab, onNotificationClick }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <>
      <nav className="top-nav">
        <div className="nav-left">
          {activeTab !== 'home' && (
            <FaArrowLeft className="back-button" />
          )}
          <FaInstagram className="instagram-logo" />
        </div>
        
        <div className="nav-right">
          <FaHeart 
            className="nav-icon" 
            onClick={() => {
              setShowNotifications(!showNotifications);
              if (onNotificationClick) onNotificationClick();
            }}
          />
          <FaPaperPlane className="nav-icon" />
        </div>
      </nav>

      {showNotifications && (
        <div className="notifications-dropdown">
          <h3>Notifications</h3>
          {notificationsData.map(notif => (
            <div key={notif.id} className="notification-item">
              <img src={notif.avatar} alt={notif.username} />
              <div className="notification-text">
                <strong>{notif.username}</strong> {notif.action}
                <span className="notification-time">{notif.time}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default TopNav;