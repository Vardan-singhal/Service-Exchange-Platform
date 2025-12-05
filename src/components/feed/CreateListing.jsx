import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Select, Card, Modal, Toast } from '../common';
import { MapPin, Upload, Clock, DollarSign, Eye, EyeOff } from 'lucide-react';

export const CreateListing = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1-7
  const [preview, setPreview] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    type: 'request', // request or offer
    category: '',
    description: '',
    location: { lat: 40.7128, lng: -74.0060, address: '' },
    startDate: '',
    endDate: '',
    availability: 'flexible',
    image: null,
    tags: [],
    compensation: '',
    credits: 0,
    visibility: 'public',
    requireVerification: false,
    expiry: '',
  });

  const [newTag, setNewTag] = useState('');

  const categories = [
    'Home Services',
    'Digital Services',
    'Education',
    'Repairs',
    'Cleaning',
    'Childcare',
    'Pet Services',
    'Moving',
    'Other',
  ];

  const availabilityOptions = [
    { value: 'flexible', label: 'Flexible' },
    { value: 'morning', label: 'Morning (6AM-12PM)' },
    { value: 'afternoon', label: 'Afternoon (12PM-6PM)' },
    { value: 'evening', label: 'Evening (6PM-10PM)' },
    { value: 'weekend', label: 'Weekend' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // In production, upload to Firebase Storage
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const handlePublish = async () => {
    setLoading(true);
    try {
      // Validate form
      if (!formData.title || !formData.category || !formData.description) {
        setToast({ type: 'error', message: 'Please fill in all required fields' });
        setLoading(false);
        return;
      }

      // Mock publish
      setTimeout(() => {
        setToast({ type: 'success', message: 'Listing published successfully!' });
        setTimeout(() => navigate('/home'), 1500);
      }, 1000);
    } catch (error) {
      setToast({ type: 'error', message: error.message });
      setLoading(false);
    }
  };

  const StepComponent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">What are you posting?</h2>
            <div className="grid grid-cols-2 gap-3">
              {['request', 'offer'].map(type => (
                <Card
                  key={type}
                  className={`p-4 cursor-pointer transition ${
                    formData.type === type
                      ? 'border-primary-600 border-2'
                      : 'hover:border-gray-300'
                  }`}
                  onClick={() => setFormData(prev => ({ ...prev, type }))}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">
                      {type === 'request' ? '🙏' : '🤝'}
                    </div>
                    <p className="font-semibold capitalize">{type}</p>
                    <p className="text-xs text-gray-600 mt-1">
                      {type === 'request'
                        ? 'I need help with something'
                        : 'I can offer a service'}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Title & Category</h2>
            <Input
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Brief title of your request/offer"
              required
            />
            <Select
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              options={categories.map(c => ({ value: c, label: c }))}
              required
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Description & Photos</h2>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what you need or offer in detail"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows="6"
              required
            />

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer">
                {formData.image ? (
                  <div>
                    <img src={formData.image} alt="Preview" className="w-full h-32 object-cover rounded mb-2" />
                    <Button variant="secondary" size="sm">Change Image</Button>
                  </div>
                ) : (
                  <div>
                    <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm font-medium">Upload a photo</p>
                    <p className="text-xs text-gray-600">PNG, JPG up to 5MB</p>
                  </div>
                )}
              </label>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Location & Availability</h2>
            <div className="p-4 bg-gray-100 rounded-lg flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm font-medium">Current Location</p>
                <p className="text-xs text-gray-600">New York, NY 10001</p>
              </div>
              <Button variant="secondary" size="sm" className="ml-auto">
                Change
              </Button>
            </div>

            <Select
              label="When are you available?"
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              options={availabilityOptions}
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Start Date"
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
              />
              <Input
                label="End Date"
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
              />
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Compensation & Tags</h2>

            {formData.type === 'offer' && (
              <>
                <Input
                  label="Hourly Rate (optional)"
                  type="number"
                  name="compensation"
                  value={formData.compensation}
                  onChange={handleChange}
                  placeholder="$50"
                />
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Skills/Tags
              </label>
              <div className="flex gap-2 mb-3">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add a skill or tag"
                  className="py-2"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                />
                <Button onClick={addTag} variant="secondary" size="sm">
                  Add
                </Button>
              </div>

              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map(tag => (
                    <div
                      key={tag}
                      className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                    >
                      {tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="text-primary-700 hover:text-primary-900"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Visibility & Settings</h2>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Who can see this?
              </label>
              <div className="space-y-2">
                {['public', 'private'].map(vis => (
                  <label key={vis} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="visibility"
                      value={vis}
                      checked={formData.visibility === vis}
                      onChange={handleChange}
                      className="rounded"
                    />
                    <span className="text-sm capitalize font-medium">{vis}</span>
                    <span className="text-xs text-gray-600">
                      {vis === 'public'
                        ? 'Visible to everyone'
                        : 'Only visible to connections'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.requireVerification}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  requireVerification: e.target.checked
                }))}
                className="rounded"
              />
              <span className="text-sm font-medium">Require verified profile</span>
            </label>

            <Input
              label="Listing Expiry (days)"
              type="number"
              name="expiry"
              value={formData.expiry}
              onChange={handleChange}
              placeholder="30"
              min="1"
              max="365"
            />
          </div>
        );

      case 7:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Preview & Publish</h2>
            <Card className="p-4">
              {formData.image && (
                <div className="h-48 bg-gray-200 rounded mb-4 overflow-hidden">
                  <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">{formData.title}</h3>
                <p className="text-sm text-gray-700">{formData.description}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {formData.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-primary-50 border-primary-200">
              <p className="text-sm text-primary-900">
                <strong>Estimated Reach:</strong> Your listing will be visible to ~150 users in your area matching these skills.
              </p>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="p-4">
            <div className="flex gap-2 mb-3">
              {[1, 2, 3, 4, 5, 6, 7].map(s => (
                <div
                  key={s}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    s <= step ? 'bg-primary-600' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-gray-600">Step {step} of 7</p>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-4">
          <StepComponent />
        </div>

        {/* Actions */}
        <div className="fixed bottom-24 left-0 right-0 bg-white border-t p-4">
          <div className="max-w-2xl mx-auto flex gap-2">
            <Button
              variant="secondary"
              onClick={() => step > 1 ? setStep(step - 1) : navigate('/home')}
              className="flex-1"
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </Button>

            {step < 7 ? (
              <Button
                variant="primary"
                onClick={() => setStep(step + 1)}
                className="flex-1"
              >
                Next
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handlePublish}
                disabled={loading}
                className="flex-1"
              >
                {loading ? 'Publishing...' : 'Publish Listing'}
              </Button>
            )}
          </div>
        </div>
      </div>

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
