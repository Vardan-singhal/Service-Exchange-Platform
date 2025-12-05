import React, { useState } from 'react';
import { Flag, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { Button, Card, Input, Modal, Toast, Textarea } from '../common';

const Textarea = ({ label, error, ...props }) => (
  <div className="w-full">
    {label && (
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
    )}
    <textarea
      className={`w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${error ? 'border-danger-500' : ''}`}
      {...props}
    />
    {error && (
      <p className="text-xs text-danger-600 mt-1">{error}</p>
    )}
  </div>
);

export const Reports = () => {
  const [activeTab, setActiveTab] = useState('report');
  const [showReportModal, setShowReportModal] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [reports, setReports] = useState([
    {
      id: '1',
      type: 'user',
      targetName: 'John Smith',
      reason: 'Inappropriate behavior',
      status: 'under_review',
      date: new Date(Date.now() - 172800000),
      description: 'User sent inappropriate messages',
    },
    {
      id: '2',
      type: 'content',
      targetName: 'Suspicious Listing',
      reason: 'Misleading information',
      status: 'resolved',
      date: new Date(Date.now() - 604800000),
      description: 'Price was different from description',
    },
  ]);

  const [reportForm, setReportForm] = useState({
    targetType: 'user', // user or content
    targetId: '',
    reason: '',
    description: '',
    evidence: [],
  });

  const [blockedUsers] = useState([
    { id: '1', name: 'Alex Johnson', blockedDate: new Date(Date.now() - 259200000) },
  ]);

  const reportReasons = [
    'Inappropriate behavior',
    'Harassment or bullying',
    'Spam or scam',
    'Misleading information',
    'Offensive content',
    'Illegal activity',
    'Other',
  ];

  const handleSubmitReport = () => {
    if (!reportForm.reason || !reportForm.description) {
      return;
    }

    const newReport = {
      id: (reports.length + 1).toString(),
      type: reportForm.targetType,
      targetName: reportForm.targetId,
      reason: reportForm.reason,
      status: 'pending',
      date: new Date(),
      description: reportForm.description,
    };

    setReports([newReport, ...reports]);
    setReportForm({ targetType: 'user', targetId: '', reason: '', description: '', evidence: [] });
    setShowReportModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto p-4">
          <h1 className="text-2xl font-bold">Safety & Reports</h1>

          {/* Tabs */}
          <div className="flex gap-2 mt-4 border-b overflow-x-auto">
            {['report', 'blocked', 'security'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors capitalize whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600'
                }`}
              >
                {tab === 'report' && '🚩'}
                {tab === 'blocked' && '🚫'}
                {tab === 'security' && '🔒'}
                <span className="ml-2">{tab}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-4">
        {/* Report Tab */}
        {activeTab === 'report' && (
          <div className="space-y-4">
            <Button
              variant="primary"
              onClick={() => setShowReportModal(true)}
              className="w-full mb-4"
            >
              <Flag className="w-4 h-4 mr-2" />
              Report User or Content
            </Button>

            <h2 className="text-lg font-semibold">Your Reports</h2>

            {reports.length === 0 ? (
              <Card className="p-8 text-center">
                <Flag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">No reports submitted yet</p>
              </Card>
            ) : (
              reports.map(report => (
                <Card key={report.id} className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold">{report.targetName}</h3>
                      <p className="text-sm text-gray-600">{report.reason}</p>
                    </div>
                    <div className="text-right">
                      {report.status === 'pending' && (
                        <div className="flex items-center gap-1 text-xs font-medium text-warning-700 bg-warning-50 px-2.5 py-1 rounded-full">
                          <Clock className="w-3 h-3" />
                          Pending
                        </div>
                      )}
                      {report.status === 'under_review' && (
                        <div className="flex items-center gap-1 text-xs font-medium text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">
                          <AlertTriangle className="w-3 h-3" />
                          Reviewing
                        </div>
                      )}
                      {report.status === 'resolved' && (
                        <div className="flex items-center gap-1 text-xs font-medium text-success-700 bg-success-50 px-2.5 py-1 rounded-full">
                          <CheckCircle className="w-3 h-3" />
                          Resolved
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 mb-2">{report.description}</p>

                  <div className="text-xs text-gray-600">
                    Submitted on {new Date(report.date).toLocaleDateString()}
                  </div>

                  <Button variant="secondary" size="sm" className="mt-3">
                    View Details
                  </Button>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Blocked Users Tab */}
        {activeTab === 'blocked' && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Blocked Users</h2>

            {blockedUsers.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-gray-600">You haven't blocked anyone</p>
              </Card>
            ) : (
              blockedUsers.map(user => (
                <Card key={user.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{user.name}</h3>
                      <p className="text-xs text-gray-600">
                        Blocked {new Date(user.blockedDate).toLocaleDateString()}
                      </p>
                    </div>
                    <Button variant="secondary" size="sm">
                      Unblock
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="space-y-4">
            <Card className="p-4 bg-primary-50 border-primary-200">
              <h2 className="font-semibold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-primary-700" />
                Safety Tips
              </h2>
              <ul className="space-y-1.5 text-sm text-primary-900">
                <li>✓ Never share personal financial information</li>
                <li>✓ Meet in public places for services</li>
                <li>✓ Report suspicious behavior immediately</li>
                <li>✓ Use in-app messaging for communication</li>
                <li>✓ Verify user profiles before engaging</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h2 className="font-semibold mb-4">Profile Verification</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">Email Verified</p>
                    <p className="text-xs text-gray-600">Confirmed</p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-success-600" />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">Phone Verification</p>
                    <p className="text-xs text-gray-600">Not verified</p>
                  </div>
                  <Button variant="secondary" size="sm">Verify</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">ID Verification</p>
                    <p className="text-xs text-gray-600">Not verified</p>
                  </div>
                  <Button variant="secondary" size="sm">Verify</Button>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h2 className="font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-2 text-sm">
                <p>✓ Login from Chrome on Windows - Jan 20, 2024, 2:30 PM</p>
                <p>✓ Password changed - Jan 15, 2024, 10:00 AM</p>
                <p>✓ Login from Safari on iPhone - Jan 10, 2024, 5:15 PM</p>
              </div>
              <Button variant="secondary" className="w-full mt-4">
                View All Activity
              </Button>
            </Card>
          </div>
        )}
      </div>

      {/* Report Modal */}
      <Modal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        title="Report User or Content"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What are you reporting?
            </label>
            <select
              value={reportForm.targetType}
              onChange={(e) => setReportForm(prev => ({ ...prev, targetType: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="user">User</option>
              <option value="content">Listing/Content</option>
            </select>
          </div>

          <Input
            label="User or Listing ID"
            value={reportForm.targetId}
            onChange={(e) => setReportForm(prev => ({ ...prev, targetId: e.target.value }))}
            placeholder="Enter username or listing ID"
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason for Report
            </label>
            <select
              value={reportForm.reason}
              onChange={(e) => setReportForm(prev => ({ ...prev, reason: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="">Select a reason</option>
              {reportReasons.map(reason => (
                <option key={reason} value={reason}>{reason}</option>
              ))}
            </select>
          </div>

          <Textarea
            label="Description"
            value={reportForm.description}
            onChange={(e) => setReportForm(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Please provide details about the report"
            rows="4"
          />

          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => setShowReportModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmitReport}
              className="flex-1"
            >
              Submit Report
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
