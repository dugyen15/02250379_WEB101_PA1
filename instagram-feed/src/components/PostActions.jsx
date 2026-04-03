import React from 'react';
import { FaHeart, FaRegHeart, FaComment, FaPaperPlane, FaBookmark, FaRegBookmark } from 'react-icons/fa';

const PostActions = ({ isLiked, onLike, onComment, onSave, isSaved }) => {
  return (
    <div className="post-actions">
      <div className="actions-left">
        <button className="action-btn" onClick={onLike}>
          {isLiked ? <FaHeart className="liked-heart" /> : <FaRegHeart />}
        </button>
        <button className="action-btn" onClick={onComment}>
          <FaComment />
        </button>
        <button className="action-btn">
          <FaPaperPlane />
        </button>
      </div>
      <button className="action-btn" onClick={onSave}>
        {isSaved ? <FaBookmark className="saved-bookmark" /> : <FaRegBookmark />}
      </button>
    </div>
  );
};

export default PostActions;