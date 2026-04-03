import React, { useState } from 'react';
import Story from './Story';
import { storiesData } from '../data/instagramData';

const StoryBar = () => {
  const [stories, setStories] = useState(storiesData);

  const handleStoryView = (storyId) => {
    setStories(stories.map(story => 
      story.id === storyId ? { ...story, isViewed: true } : story
    ));
  };

  return (
    <div className="story-bar">
      <div className="story-scroll">
        {stories.map(story => (
          <Story 
            key={story.id} 
            story={story} 
            onView={handleStoryView}
          />
        ))}
      </div>
    </div>
  );
};

export default StoryBar;