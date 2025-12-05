import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './utils/store';

// Pages
import { SignUp } from './components/auth/SignUp';
import { SignIn } from './components/auth/SignIn';
import { Onboarding } from './components/auth/Onboarding';
import { Feed } from './components/feed/Feed';
import { CreateListing } from './components/feed/CreateListing';
import { MapView } from './components/map/MapView';
import { ChatList, ChatWindow } from './components/chat/ChatWindow';
import { PublicProfile, MyDashboard } from './components/profile/Profile';
import { CreditsMarketplace } from './components/marketplace/Marketplace';
import { BottomNav } from './components/common/Navigation';

// Styles
import './styles/globals.css';

function AppContent() {
  const { isAuthenticated, user, setLoading } = useAuthStore();

  useEffect(() => {
    // Check auth on mount
    setLoading(false);
  }, []);

  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/onboarding" element={<Onboarding />} />
        
        {/* Main Routes */}
        <Route path="/home" element={<Feed />} />
        <Route path="/map" element={<MapView />} />
        <Route path="/chat" element={<ChatList />} />
        <Route path="/chat/:id" element={<ChatWindow conversationId={''} recipientName={''} recipientAvatar={null} />} />
        <Route path="/profile" element={<MyDashboard />} />
        <Route path="/profile/:id" element={<PublicProfile userId={''} />} />
        <Route path="/create" element={<CreateListing />} />
        <Route path="/marketplace" element={<CreditsMarketplace />} />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to={isAuthenticated ? '/home' : '/login'} />} />
      </Routes>

      {/* Bottom Navigation - Always visible on main routes */}
      {isAuthenticated && <BottomNav />}
    </Router>
  );
}

export default AppContent;
