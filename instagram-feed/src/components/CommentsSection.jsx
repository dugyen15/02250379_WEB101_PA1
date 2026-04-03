import React from 'react';
import { FaTimes } from 'react-icons/fa';

const CommentsSection = ({ comments, onClose, onAddComment }) => {
  return (
    <div className="comments-modal">
      <div className="comments-modal-content">
        <div className="comments-header">
          <h3>Comments</h3>
          <FaTimes className="close-comments" onClick={onClose} />
        </div>
        <div className="comments-list">
          {comments.map(comment => (
            <div key={comment.id} className="comment-item">
              <div className="comment-avatar">👤</div>
              <div className="comment-details">
                <strong>{comment.username}</strong>
                <p>{comment.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommentsSection;