import React, { useState } from 'react';
import { FaPlus } from 'react-icons/fa';

const Story = ({ story, onView }) => {
  const [isViewed, setIsViewed] = useState(story.isViewed);
  const [showStoryModal, setShowStoryModal] = useState(false);

  const handleStoryClick = () => {
    if (story.username === 'your_story') {
      // Create new story functionality
      alert('Create new story feature');
    } else {
      setShowStoryModal(true);
      if (!isViewed) {
        setIsViewed(true);
        onView(story.id);
      }
    }
  };

  return (
    <>
      <div className="story-item" onClick={handleStoryClick}>
        <div className={`story-ring ${isViewed ? 'viewed' : 'unviewed'} ${story.username === 'your_story' ? 'your-story' : ''}`}>
          <img src={story.avatar} alt={story.username} className="story-avatar" />
          {story.username === 'your_story' && (
            <div className="add-story-icon">
              <FaPlus />
            </div>
          )}
        </div>
        <span className="story-username">
          {story.username === 'your_story' ? 'Your Story' : story.username}
        </span>
      </div>

      {showStoryModal && (
        <div className="story-modal" onClick={() => setShowStoryModal(false)}>
          <div className="story-content">
            <img src={story.avatar} alt={story.username} />
            <div className="story-username-display">{story.username}</div>
            <div className="story-timestamp">Just now</div>
          </div>
        </div>
      )}
    </>
  );
};

export default Story;