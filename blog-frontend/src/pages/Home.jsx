import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const { getToken } = useAuth();

  const fetchPosts = async (pageNum) => {
    try {
      const response = await fetch(`http://localhost:8080/api/posts?page=${pageNum}&size=5`);
      const data = await response.json();
      
      if (pageNum === 0) {
        setPosts(data.content);
      } else {
        setPosts(prev => [...prev, ...data.content]);
      }
      setHasMore(!data.last);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts(0);
  }, []);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPosts(nextPage);
  };

  if (loading) {
    return <div className="loading"><div className="spinner-border text-primary" role="status"></div></div>;
  }

  return (
    <div className="home-container py-4">
      <h1 className="mb-4">Latest Posts</h1>
      {posts.length === 0 ? (
        <p className="text-muted">No posts yet. Be the first to create one!</p>
      ) : (
        <>
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
          {hasMore && (
            <div className="text-center mb-4">
              <button className="btn btn-primary" onClick={loadMore}>
                Load More
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;