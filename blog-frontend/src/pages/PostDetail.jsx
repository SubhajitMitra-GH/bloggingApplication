import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const { user, getToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8080/api/posts/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Post not found');
        return res.json();
      })
      .then(data => {
        setPost(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    
    try {
      const token = getToken();
      const response = await fetch(`http://localhost:8080/api/posts/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to delete post');
      }

      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      const token = getToken();
      const response = await fetch(`http://localhost:8080/api/comments/post/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ content: comment })
      });

      if (!response.ok) throw new Error('Failed to add comment');

      const newComment = await response.json();
      setPost(prev => ({
        ...prev,
        comments: [newComment, ...prev.comments],
        commentCount: prev.commentCount + 1
      }));
      setComment('');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;

    try {
      const token = getToken();
      await fetch(`http://localhost:8080/api/comments/${commentId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });

      setPost(prev => ({
        ...prev,
        comments: prev.comments.filter(c => c.id !== commentId),
        commentCount: prev.commentCount - 1
      }));
    } catch (err) {
      setError(err.message);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) return <div className="loading"><div className="spinner-border text-primary" role="status"></div></div>;
  if (error && !post) return <div className="alert alert-danger">{error}</div>;

  const isAuthor = user && post?.author && user.id === post.author.id;

  return (
    <div className="post-detail-container py-4">
      {error && <div className="alert alert-danger">{error}</div>}
      
      {post && (
        <>
          {post.imageUrl && (
            <img src={post.imageUrl} className="w-100 mb-4" style={{ maxHeight: '400px', objectFit: 'cover' }} alt={post.title} />
          )}
          
          <h1 className="mb-3">{post.title}</h1>
          
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <p className="mb-0">
                <i className="bi bi-person me-1"></i>
                <Link to={`/user/${post.author?.id}`}>{post.author?.username}</Link>
              </p>
              <p className="text-muted mb-0">
                <small>
                  <i className="bi bi-calendar me-1"></i>
                  {formatDate(post.createdAt)}
                  {post.updatedAt && post.updatedAt !== post.createdAt && (
                    <span className="ms-2">(Updated: {formatDate(post.updatedAt)})</span>
                  )}
                </small>
              </p>
            </div>
            
            {isAuthor && (
              <div>
                <Link to={`/edit/${post.id}`} className="btn btn-sm btn-outline-primary me-2">
                  <i className="bi bi-pencil"></i> Edit
                </Link>
                <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>
                  <i className="bi bi-trash"></i> Delete
                </button>
              </div>
            )}
          </div>

          <div className="post-content mb-5" style={{ fontSize: '1.1rem' }}>
            {post.content}
          </div>

          <hr />

          <h4 className="mb-4">Comments ({post.commentCount})</h4>

          {user ? (
            <form onSubmit={handleCommentSubmit} className="mb-4">
              <div className="mb-3">
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Write a comment..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Post Comment</button>
            </form>
          ) : (
            <p className="text-muted mb-4">
              <Link to="/login">Login</Link> to post a comment.
            </p>
          )}

          <div className="comments-section">
            {post.comments && post.comments.map(c => (
              <div key={c.id} className="comment-card">
                <div className="d-flex justify-content-between">
                  <strong>
                    <Link to={`/user/${c.user?.id}`}>{c.user?.username}</Link>
                  </strong>
                  <small className="text-muted">{formatDate(c.createdAt)}</small>
                </div>
                <p className="mb-2 mt-2">{c.content}</p>
                {user && user.id === c.user?.id && (
                  <button 
                    className="btn btn-sm btn-outline-danger py-0" 
                    onClick={() => handleDeleteComment(c.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
            {(!post.comments || post.comments.length === 0) && (
              <p className="text-muted">No comments yet.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default PostDetail;