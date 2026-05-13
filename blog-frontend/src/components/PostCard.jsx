import React from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="card mb-4">
      {post.imageUrl && (
        <img src={post.imageUrl} className="post-image w-100" alt={post.title} />
      )}
      <div className="card-body">
        <h5 className="card-title">{post.title}</h5>
        <p className="card-text text-muted">
          <small>
            <i className="bi bi-person me-1"></i>
            {post.author?.username} &nbsp;
            <i className="bi bi-calendar ms-2 me-1"></i>
            {formatDate(post.createdAt)} &nbsp;
            <i className="bi bi-chat-left-text ms-2 me-1"></i>
            {post.commentCount} comments
          </small>
        </p>
        <p className="card-text">{truncateContent(post.content)}</p>
        <Link to={`/post/${post.id}`} className="btn btn-primary">
          Read More
        </Link>
      </div>
    </div>
  );
};

export default PostCard;