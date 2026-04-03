import React from 'react';
import { 
  FaHome, 
  FaSearch, 
  FaPlusSquare, 
  FaRegHeart, 
  FaUser 
} from 'react-icons/fa';

const BottomNav = ({ activeTab, onTabChange, onCreatePost }) => {
  const navItems = [
    { id: 'home', icon: FaHome, label: 'Home' },
    { id: 'search', icon: FaSearch, label: 'Search' },
    { id: 'create', icon: FaPlusSquare, label: 'Create' },
    { id: 'notifications', icon: FaRegHeart, label: 'Notifications' },
    { id: 'profile', icon: FaUser, label: 'Profile' }
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map(item => (
        <button
          key={item.id}
          className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => {
            if (item.id === 'create') {
              onCreatePost();
            } else {
              onTabChange(item.id);
            }
          }}
        >
          <item.icon />
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;