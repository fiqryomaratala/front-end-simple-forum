import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
// Import halaman lain jika sudah dibuat
// import SignUpPage from './pages/SignUpPage';
// import ProfilePage from './pages/ProfilePage';
// import PostDetailPage from './pages/PostDetailPage';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        {/* <Route path="/signup" element={<SignUpPage />} /> */}
        {/* <Route path="/profile" element={<ProfilePage />} /> */}
        {/* <Route path="/post/:id" element={<PostDetailPage />} /> */}
      </Routes>
    </>
  );
}