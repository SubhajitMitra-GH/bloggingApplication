import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PostCard from '../components/PostCard';

const UserPosts = () => {
  const { userId } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');

  useEffect(() => {
    fetch(`http://localhost:8080/api/posts/user/${userId}?page=0&size=100`)
      .then(res => res.json())
      .then(data => {
        setPosts(data.content || []);
        if (data.content && data.content.length > 0) {
          setUsername(data.content[0].author?.username || 'User');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <div className="loading"><div className="spinner-border text-primary" role="status"></div></div>;

  return (
    <div className="home-container py-4">
      <h2 className="mb-4">Posts by {username}</h2>
      {posts.length === 0 ? (
        <p className="text-muted">No posts by this user yet.</p>
      ) : (
        posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))
      )}
    </div>
  );
};

export default UserPosts;