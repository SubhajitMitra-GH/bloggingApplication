import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreatePost from './pages/CreatePost';
import PostDetail from './pages/PostDetail';
import MyPosts from './pages/MyPosts';
import EditPost from './pages/EditPost';
import UserPosts from './pages/UserPosts';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-vh-100">
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/create" element={<CreatePost />} />
              <Route path="/post/:id" element={<PostDetail />} />
              <Route path="/myposts" element={<MyPosts />} />
              <Route path="/edit/:id" element={<EditPost />} />
              <Route path="/user/:userId" element={<UserPosts />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;