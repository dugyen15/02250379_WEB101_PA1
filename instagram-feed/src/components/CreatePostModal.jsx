import React, { useState } from 'react';
import { FaTimes, FaImage } from 'react-icons/fa';

const CreatePostModal = ({ onClose, onCreate }) => {
  const [caption, setCaption] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (selectedImage) {
      const newPost = {
        id: Date.now(),
        username: 'current_user',
        userAvatar: 'https://randomuser.me/api/portraits/women/1.jpg',
        location: 'Current Location',
        postImage: selectedImage,
        caption: caption,
        likes: 0,
        timestamp: 'Just now',
        comments: [],
        isLiked: false,
        isSaved: false
      };
      onCreate(newPost);
      onClose();
    }
  };

  return (
    <div className="create-post-modal">
      <div className="create-post-content">
        <div className="create-post-header">
          <h3>Create new post</h3>
          <FaTimes className="close-modal" onClick={onClose} />
        </div>
        
        {!selectedImage ? (
          <div className="upload-area" onClick={() => document.getElementById('imageInput').click()}>
            <FaImage className="upload-icon" />
            <p>Select image from gallery</p>
            <input
              id="imageInput"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
          </div>
        ) : (
          <div className="preview-area">
            <img src={selectedImage} alt="Preview" className="preview-image" />
            <textarea
              placeholder="Write a caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="caption-input"
            />
            <button className="share-btn" onClick={handleSubmit}>
              Share
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreatePostModal;