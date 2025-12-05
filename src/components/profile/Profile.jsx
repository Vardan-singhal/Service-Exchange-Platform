import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Globe,
  Heart,
  FileText,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Badge, Avatar, Rating } from '../common';
import { useAuthStore, useProfileStore } from '../../utils/store';

export const PublicProfile = ({ userId }) => {
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);

  // In production, fetch profile by userId
  const profile = {
    id: userId,
    name: 'Sarah Johnson',
    avatar: null,
    location: 'New York, NY',
    rating: 4.5,
    reviews: 28,
    verified: true,
    bio: 'Professional home services specialist with 5+ years of experience.',
    skills: ['painting', 'wall-finishing', 'interior-design'],
    badges: [
      { id: '1', name: 'Top Rated', icon: '⭐' },
      { id: '2', name: 'Verified', icon: '✓' },
      { id: '3', name: '50+ Reviews', icon: '👍' },
    ],
    completedServices: 52,
    responseTime: '2 hours',
    email: 'sarah@example.com',
    phone: '+1 (555) 123-4567',
    website: 'sarah-services.com',
    availability: 'Weekend',
    recent: [
      { date: '2024-01-15', service: 'Home Painting', client: 'John Doe', rating: 5 },
      { date: '2024-01-10', service: 'Wall Finishing', client: 'Jane Smith', rating: 4 },
    ],
  };

  const handleMessageClick = () => {
    // Navigate to chat screen with this user as recipient.
    // Your /chat route can read location.state to pre-select the conversation.
    navigate('/chat', {
      state: {
        recipientId: profile.id,
        recipientName: profile.name,
        recipientAvatar: profile.avatar,
      },
    });
  };

  const handleToggleSave = () => {
    setIsSaved(prev => !prev);
    // In real app, also call API to save/unsave this profile
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-2xl mx-auto p-4">
          <div className="flex gap-4 mb-4">
            <Avatar size="lg" name={profile.name} src={profile.avatar} />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold">{profile.name}</h1>
                {profile.verified && <Badge variant="success">✓ Verified</Badge>}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <Rating value={Math.round(profile.rating)} readOnly size="sm" />
                <span className="text-sm font-medium">{profile.rating}</span>
                <span className="text-xs text-gray-600">
                  ({profile.reviews} reviews)
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-4">
            <Card className="p-3 text-center">
              <p className="text-2xl font-bold">{profile.completedServices}</p>
              <p className="text-xs text-gray-600">Services</p>
            </Card>
            <Card className="p-3 text-center">
              <p className="text-lg font-bold">{profile.responseTime}</p>
              <p className="text-xs text-gray-600">Avg Response</p>
            </Card>
            <Card className="p-3 text-center">
              <p className="text-lg font-bold">{profile.availability}</p>
              <p className="text-xs text-gray-600">Available</p>
            </Card>
          </div>

          <div className="flex gap-2">
            <Button
              variant="primary"
              className="flex-1 flex items-center justify-center gap-2"
              onClick={handleMessageClick}
            >
              <Mail className="w-4 h-4" />
              Message
            </Button>
            <Button
              variant={isSaved ? 'danger' : 'secondary'}
              className="flex-1 flex items-center justify-center gap-2"
              onClick={handleToggleSave}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-4 space-y-4">
        {/* Bio */}
        <Card className="p-4">
          <h2 className="font-semibold mb-2">About</h2>
          <p className="text-sm text-gray-700">{profile.bio}</p>
        </Card>

        {/* Skills */}
        <Card className="p-4">
          <h2 className="font-semibold mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <Badge key={skill} variant="primary">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Badges */}
        <Card className="p-4">
          <h2 className="font-semibold mb-3">Badges</h2>
          <div className="grid grid-cols-3 gap-4">
            {profile.badges.map((badge) => (
              <div key={badge.id} className="text-center">
                <div className="text-3xl mb-2">{badge.icon}</div>
                <p className="text-xs font-medium">{badge.name}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Contact Info */}
        <Card className="p-4">
          <h2 className="font-semibold mb-3">Contact Information</h2>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gray-600" />
              <a
                href={`mailto:${profile.email}`}
                className="text-primary-600 hover:underline"
              >
                {profile.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gray-600" />
              <a
                href={`tel:${profile.phone}`}
                className="text-primary-600 hover:underline"
              >
                {profile.phone}
              </a>
            </div>
            {profile.website && (
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-gray-600" />
                <a
                  href={`https://${profile.website}`}
                  className="text-primary-600 hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {profile.website}
                </a>
              </div>
            )}
          </div>
        </Card>

        {/* Recent Reviews / Activity */}
        <Card className="p-4">
          <h2 className="font-semibold mb-3">Recent Activity</h2>
          <div className="space-y-3">
            {profile.recent.map((item, i) => (
              <div key={i} className="pb-3 border-b last:border-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-sm">{item.service}</p>
                  <Rating value={item.rating} readOnly size="sm" />
                </div>
                <p className="text-xs text-gray-600">{item.client}</p>
                <p className="text-xs text-gray-500">
                  {new Date(item.date).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Report Button */}
        <Button
          variant="danger"
          className="w-full flex items-center justify-center gap-2"
          onClick={() => {
            // Stub for report user flow
            alert('Report flow coming soon.');
          }}
        >
          <FileText className="w-4 h-4" />
          Report User
        </Button>
      </div>
    </div>
  );
};

export const MyDashboard = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAuthStore();
  const { setProfile } = useProfileStore();
  const [activeTab, setActiveTab] = useState('active');

  const tabs = ['active', 'pending', 'completed', 'drafts', 'bookmarked'];

  const mockData = {
    active: [
      {
        id: '1',
        title: 'Need painting help',
        type: 'request',
        status: 'active',
        applicants: 3,
        createdAt: new Date(Date.now() - 86400000),
      },
    ],
    pending: [
      {
        id: '2',
        title: 'Website design offer',
        type: 'offer',
        status: 'pending',
        applicants: 5,
        createdAt: new Date(Date.now() - 172800000),
      },
    ],
    completed: [
      {
        id: '3',
        title: 'Fixed plumbing issue',
        type: 'request',
        status: 'completed',
        rating: 5,
        completedAt: new Date(Date.now() - 604800000),
      },
    ],
    drafts: [
      {
        id: '4',
        title: 'Need graphic design',
        type: 'request',
        status: 'draft',
        createdAt: new Date(Date.now() - 3600000),
      },
    ],
    bookmarked: [
      {
        id: '5',
        title: 'English tutoring available',
        type: 'offer',
        status: 'active',
        bookmarkedAt: new Date(Date.now() - 259200000),
      },
    ],
  };

  const handleLogout = () => {
    // Clear auth + profile and go back to login
    setUser(null);
    setProfile(null);
    navigate('/login');
  };

  const handleViewItem = (item) => {
    // In real app, navigate to detail page for this item
    console.log('View item', item);
    alert(`View details for: ${item.title}`);
  };

  const handleManageItem = (item) => {
    console.log('Manage item', item);
    alert(`Manage: ${item.title}`);
  };

  const handleEditItem = (item) => {
    console.log('Edit item', item);
    alert(`Edit draft: ${item.title}`);
  };

  const handleCloseItem = (item) => {
    console.log('Close item', item);
    alert(`Close listing: ${item.title}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">My Dashboard</h1>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            <Card className="p-3 text-center">
              <p className="text-lg font-bold text-primary-600">4</p>
              <p className="text-xs text-gray-600">Active</p>
            </Card>
            <Card className="p-3 text-center">
              <p className="text-lg font-bold text-warning-600">2</p>
              <p className="text-xs text-gray-600">Pending</p>
            </Card>
            <Card className="p-3 text-center">
              <p className="text-lg font-bold text-success-600">12</p>
              <p className="text-xs text-gray-600">Completed</p>
            </Card>
            <Card className="p-3 text-center">
              <p className="text-lg font-bold">4.8</p>
              <p className="text-xs text-gray-600">Rating</p>
            </Card>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto -mx-4 px-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-2 text-sm font-medium whitespace-nowrap rounded-lg transition-colors ${
                  activeTab === tab
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-4 space-y-3">
        {mockData[activeTab].map((item) => (
          <Card key={item.id} className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className="font-semibold">{item.title}</h3>
                <Badge
                  variant={item.type === 'request' ? 'primary' : 'success'}
                >
                  {item.type}
                </Badge>
              </div>
              {item.status === 'completed' && item.rating && (
                <div className="text-right">
                  <Rating value={item.rating} readOnly size="sm" />
                </div>
              )}
            </div>

            {item.applicants && (
              <p className="text-xs text-gray-600 mb-3">
                {item.applicants} applicants
              </p>
            )}

            <div className="flex gap-2">
              <Button
                variant="primary"
                size="sm"
                className="flex-1"
                onClick={() => handleViewItem(item)}
              >
                View
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={() =>
                  item.status === 'draft'
                    ? handleEditItem(item)
                    : handleManageItem(item)
                }
              >
                {item.status === 'draft' ? 'Edit' : 'Manage'}
              </Button>
              {item.status === 'active' && (
                <Button
                  variant="danger"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleCloseItem(item)}
                >
                  Close
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
