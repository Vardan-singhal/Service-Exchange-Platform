import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Lock, MapPin, Trash2, LogOut, AlertCircle, FileText, Eye, EyeOff } from 'lucide-react';
import { Button, Card, Modal, Input, Toggle, Toast } from '../common';
import { useAuthStore } from '../../utils/store';

export const Settings = () => {
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('account');
  const [toast, setToast] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [settings, setSettings] = useState({
    notifications: {
      push: true,
      email: true,
      sms: false,
      marketing: false,
    },
    privacy: {
      profileVisible: true,
      shareLocation: true,
      allowMessages: true,
      allowReviews: true,
    },
    preferences: {
      theme: 'light',
      language: 'en',
      offlineMode: true,
      cacheData: true,
    },
  });

  const handleNotificationToggle = (key) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key],
      },
    }));
    setToast({
      type: 'success',
      message: 'Notification settings updated',
    });
  };

  const handlePrivacyToggle = (key) => {
    setSettings(prev => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [key]: !prev.privacy[key],
      },
    }));
    setToast({
      type: 'success',
      message: 'Privacy settings updated',
    });
  };

  const handleLogout = () => {
    logout();
    setToast({
      type: 'success',
      message: 'You have been logged out',
    });
    setTimeout(() => navigate('/login'), 1500);
  };

  const handleDeleteAccount = () => {
    // In production, call API to delete account
    setToast({
      type: 'success',
      message: 'Your account has been deleted',
    });
    setTimeout(() => navigate('/login'), 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto p-4">
          <h1 className="text-2xl font-bold">Settings</h1>

          {/* Tabs */}
          <div className="flex gap-2 mt-4 border-b overflow-x-auto">
            {['account', 'notifications', 'privacy', 'preferences'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors capitalize whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-4">
        {/* Account Tab */}
        {activeTab === 'account' && (
          <div className="space-y-4">
            <Card className="p-4">
              <h2 className="font-semibold mb-4">Account Information</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Email</p>
                  <p className="font-medium">user@example.com</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Member Since</p>
                  <p className="font-medium">January 15, 2024</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">User ID</p>
                  <p className="font-medium text-xs text-gray-500">usr_12345678</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h2 className="font-semibold mb-4">Security</h2>
              <Button variant="secondary" className="w-full mb-2">
                <Lock className="w-4 h-4 mr-2" />
                Change Password
              </Button>
              <Button variant="secondary" className="w-full">
                <Lock className="w-4 h-4 mr-2" />
                Two-Factor Authentication
              </Button>
            </Card>

            <Card className="p-4">
              <h2 className="font-semibold mb-4">Linked Accounts</h2>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <span>Google</span>
                  <Button variant="secondary" size="sm">Connected</Button>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h2 className="font-semibold mb-4">Danger Zone</h2>
              <Button
                variant="danger"
                className="w-full mb-2"
                onClick={() => setShowLogoutModal(true)}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
              <Button
                variant="danger"
                className="w-full"
                onClick={() => setShowDeleteModal(true)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account
              </Button>
            </Card>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <Card className="p-4">
              <h2 className="font-semibold mb-4">Notification Channels</h2>
              <div className="space-y-3">
                {Object.entries(settings.notifications).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                  >
                    <div>
                      <p className="font-medium capitalize">{key} Notifications</p>
                      <p className="text-xs text-gray-600">
                        {key === 'push' && 'Browser notifications'}
                        {key === 'email' && 'Email digest'}
                        {key === 'sms' && 'Text messages'}
                        {key === 'marketing' && 'Promotional offers'}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={() => handleNotificationToggle(key)}
                      className="rounded"
                    />
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h2 className="font-semibold mb-4">Notification Preferences</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium">New Requests Match</p>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <p className="font-medium">Messages</p>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <p className="font-medium">Ratings & Reviews</p>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <p className="font-medium">Service Reminders</p>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Privacy Tab */}
        {activeTab === 'privacy' && (
          <div className="space-y-4">
            <Card className="p-4">
              <h2 className="font-semibold mb-4">Profile Visibility</h2>
              <div className="space-y-3">
                {Object.entries(settings.privacy).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                  >
                    <div>
                      <p className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                      <p className="text-xs text-gray-600">
                        {key === 'profileVisible' && 'Show your profile to other users'}
                        {key === 'shareLocation' && 'Share your location with matched users'}
                        {key === 'allowMessages' && 'Allow direct messages'}
                        {key === 'allowReviews' && 'Allow others to review your services'}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={() => handlePrivacyToggle(key)}
                      className="rounded"
                    />
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Privacy Documents
              </h2>
              <div className="space-y-2">
                <Button variant="secondary" className="w-full justify-start">
                  Privacy Policy
                </Button>
                <Button variant="secondary" className="w-full justify-start">
                  Terms of Service
                </Button>
                <Button variant="secondary" className="w-full justify-start">
                  Data Usage Agreement
                </Button>
              </div>
            </Card>

            <Card className="p-4">
              <h2 className="font-semibold mb-4">Data Management</h2>
              <Button variant="secondary" className="w-full mb-2">
                📥 Export My Data
              </Button>
              <Button variant="secondary" className="w-full">
                🗑️ Clear Cache
              </Button>
            </Card>
          </div>
        )}

        {/* Preferences Tab */}
        {activeTab === 'preferences' && (
          <div className="space-y-4">
            <Card className="p-4">
              <h2 className="font-semibold mb-4">App Preferences</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-xs text-gray-600">Easier on the eyes</p>
                  </div>
                  <input type="checkbox" className="rounded" />
                </div>
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium">Offline Mode</p>
                    <p className="text-xs text-gray-600">Use saved content offline</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium">Auto-cache Data</p>
                    <p className="text-xs text-gray-600">Cache images for faster load</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h2 className="font-semibold mb-4">Language & Region</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">Language</label>
                  <select className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Time Zone</label>
                  <select className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Eastern (ET)</option>
                    <option>Central (CT)</option>
                    <option>Mountain (MT)</option>
                    <option>Pacific (PT)</option>
                  </select>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h2 className="font-semibold mb-4">PWA Options</h2>
              <Button variant="secondary" className="w-full">
                📱 Add to Home Screen
              </Button>
            </Card>
          </div>
        )}
      </div>

      {/* Logout Modal */}
      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Logout"
      >
        <div className="space-y-4">
          <p className="text-gray-700">Are you sure you want to logout?</p>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => setShowLogoutModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleLogout}
              className="flex-1"
            >
              Logout
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Account Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Account"
      >
        <div className="space-y-4">
          <div className="p-3 bg-danger-50 border border-danger-200 rounded text-danger-700 text-sm flex gap-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">This action cannot be undone</p>
              <p className="text-xs mt-1">All your data will be permanently deleted</p>
            </div>
          </div>
          <Input
            label="Type 'DELETE' to confirm"
            placeholder="DELETE"
          />
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => setShowDeleteModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteAccount}
              className="flex-1"
            >
              Delete Account
            </Button>
          </div>
        </div>
      </Modal>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};
