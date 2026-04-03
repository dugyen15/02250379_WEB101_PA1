import React, { useState } from 'react';
import { 
  FaHeart, 
  FaRegHeart, 
  FaComment, 
  FaPaperPlane, 
  FaBookmark, 
  FaRegBookmark,
  FaEllipsisH,
  FaSmile 
} from 'react-icons/fa';
import PostActions from './PostActions';
import CommentsSection from './CommentsSection';

const PostCard = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(post.comments);

  const handleLike = () => {
    if (isLiked) {
      setLikesCount(likesCount - 1);
    } else {
      setLikesCount(likesCount + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      const newComment = {
        id: comments.length + 1,
        username: 'current_user',
        text: commentText,
        likes: 0
      };
      setComments([...comments, newComment]);
      setCommentText('');
    }
  };

  const formatLikes = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="post-card">
      {/* Post Header */}
      <div className="post-header">
        <div className="post-user-info">
          <img src={post.userAvatar} alt={post.username} className="post-avatar" />
          <div className="post-user-details">
            <span className="post-username">{post.username}</span>
            <span className="post-location">{post.location}</span>
          </div>
        </div>
        <FaEllipsisH className="post-more-icon" />
      </div>

      {/* Post Image */}
      <div className="post-image-container">
        <img src={post.postImage} alt="Post" className="post-image" />
      </div>

      {/* Post Actions */}
      <PostActions 
        isLiked={isLiked}
        onLike={handleLike}
        onComment={() => setShowComments(!showComments)}
        onSave={handleSave}
        isSaved={isSaved}
      />

      {/* Likes */}
      <div className="post-likes">
        <strong>{formatLikes(likesCount)} likes</strong>
      </div>

      {/* Caption */}
      <div className="post-caption">
        <strong>{post.username}</strong> {post.caption}
      </div>

      {/* Comments Section */}
      {comments.length > 0 && (
        <div className="post-comments">
          {comments.slice(0, 2).map(comment => (
            <div key={comment.id} className="comment">
              <strong>{comment.username}</strong> {comment.text}
              {comment.likes > 0 && <span className="comment-likes">❤️ {comment.likes}</span>}
            </div>
          ))}
          {comments.length > 2 && (
            <button 
              className="view-comments-btn"
              onClick={() => setShowComments(!showComments)}
            >
              View all {comments.length} comments
            </button>
          )}
        </div>
      )}

      {/* Timestamp */}
      <div className="post-timestamp">{post.timestamp}</div>

      {/* Add Comment */}
      <form className="add-comment-form" onSubmit={handleAddComment}>
        <FaSmile className="comment-emoji" />
        <input
          type="text"
          placeholder="Add a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          className="comment-input"
        />
        {commentText.trim() && (
          <button type="submit" className="post-comment-btn">Post</button>
        )}
      </form>

      {/* Full Comments Modal */}
      {showComments && (
        <CommentsSection 
          comments={comments}
          onClose={() => setShowComments(false)}
          onAddComment={handleAddComment}
        />
      )}
    </div>
  );
};

export default PostCard;