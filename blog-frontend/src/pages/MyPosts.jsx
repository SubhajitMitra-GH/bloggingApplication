import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

const MyPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, getToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetch(`http://localhost:8080/api/posts/user/${user.id}?page=0&size=100`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    })
      .then(res => res.json())
      .then(data => {
        setPosts(data.content || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setLoading(false);
      });
  }, [user, getToken, navigate]);

  if (loading) return <div className="loading"><div className="spinner-border text-primary" role="status"></div></div>;

  return (
    <div className="home-container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>My Posts</h1>
        <a href="/create" className="btn btn-primary">
          <i className="bi bi-plus-lg me-2"></i>
          New Post
        </a>
      </div>
      
      {posts.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted mb-3">You haven't created any posts yet.</p>
          <a href="/create" className="btn btn-primary">Create Your First Post</a>
        </div>
      ) : (
        posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))
      )}
    </div>
  );
};

export default MyPosts;