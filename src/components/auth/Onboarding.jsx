import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiCamera, FiCheck } from 'react-icons/fi';
import { Button, Input, Card, Avatar, Toast } from '../common';
import { useProfileStore, useAuthStore } from '../../utils/store';
import { getUserLocation } from '../../utils/helpers';

// Enhanced Onboarding Component
// - Replaces lucide-react with react-icons for consistency
// - Better responsiveness, clearer visual hierarchy, improved accessibility
// - Avatar preview, better skill chips, keyboard support for custom skills
// - Smooth progress bar, mobile-first layout, and small map placeholder

export const Onboarding = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { setProfile, setLocation, setSkills } = useProfileStore();
  const [step, setStep] = useState(1);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    avatar: null,
    location: { lat: null, lng: null, address: '' },
    skills: [],
    availability: 'flexible',
    notifications: { push: true, email: true, sms: false },
  });

  const [newSkill, setNewSkill] = useState('');

  const availableSkills = [
    'Painting', 'Plumbing', 'Electrical', 'Carpentry', 'Cleaning',
    'Cooking', 'Gardening', 'Pet Care', 'Babysitting', 'Tutoring',
    'Web Design', 'App Development', 'Writing', 'Photography', 'Video Editing',
  ];

  useEffect(() => {
    // small safeguard: if user is not present, redirect to login
    if (!user) navigate('/login');
  }, [user, navigate]);

  const handleUseCurrentLocation = async () => {
    setLoading(true);
    try {
      const location = await getUserLocation();
      setFormData(prev => ({ ...prev, location: { ...location, address: location.address || 'Current Location' } }));
      setToast({ type: 'success', message: 'Location detected successfully!' });
    } catch (error) {
      setToast({ type: 'error', message: 'Could not get location. Please allow location access.' });
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData(prev => ({ ...prev, avatar: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const toggleSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter(s => s !== skill) : [...prev.skills, skill]
    }));
  };

  const addCustomSkill = () => {
    const s = newSkill.trim();
    if (!s) return;
    if (!formData.skills.includes(s)) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, s] }));
    }
    setNewSkill('');
  };

  const removeSkill = (skill) => {
    setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
  };

  const handleComplete = async () => {
    setLoading(true);
    try {
      setProfile({
        id: user?.id,
        displayName: user?.displayName,
        avatar: formData.avatar,
        location: formData.location,
        skills: formData.skills,
        availability: formData.availability,
        verified: false,
        rating: 0,
        reviews: 0,
        completedServices: 0,
      });

      setLocation(formData.location);
      setSkills(formData.skills);

      setToast({ type: 'success', message: 'Profile setup complete!' });
      setTimeout(() => navigate('/home'), 1200);
    } catch (error) {
      setToast({ type: 'error', message: error.message || 'Failed to save profile' });
    } finally {
      setLoading(false);
    }
  };

  const Progress = () => {
    const percent = Math.round(((step - 1) / 5) * 100);
    return (
      <div className="w-full py-3 bg-white border-b">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-slate-600">Step {step} of 6</div>
            <div className="text-xs text-slate-500">{percent}% complete</div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-primary-300 transition-all" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>
    );
  };

  const StepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Welcome aboard, {user?.displayName || 'friend'}!</h2>
            <p className="text-slate-600">A couple of quick steps to personalize your experience.</p>

            <Card className="p-4 bg-gradient-to-r from-primary-50 to-white border">
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-primary-600 bg-primary-100 rounded-full p-1"><FiCheck className="w-4 h-4" /></span>
                  <div>
                    <strong className="block">Find local work</strong>
                    <span className="text-xs text-slate-600">Browse requests matching your skills</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-primary-600 bg-primary-100 rounded-full p-1"><FiCheck className="w-4 h-4" /></span>
                  <div>
                    <strong className="block">Get hired</strong>
                    <span className="text-xs text-slate-600">Secure jobs and build your reputation</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-primary-600 bg-primary-100 rounded-full p-1"><FiCheck className="w-4 h-4" /></span>
                  <div>
                    <strong className="block">Connect</strong>
                    <span className="text-xs text-slate-600">Message and collaborate with the community</span>
                  </div>
                </li>
              </ul>
            </Card>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Add your photo</h2>
            <p className="text-slate-600">A friendly photo helps people recognize you.</p>

            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <Avatar size="xl" name={user?.displayName} src={formData.avatar} />
              </div>

              <div className="flex-1 space-y-3 w-full">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input id="avatar-upload" type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                  <Button variant="outline" as="span" className="flex items-center gap-2">
                    <FiCamera /> Upload photo
                  </Button>
                </label>

                <div className="text-sm text-slate-600">
                  Or choose a default avatar below.
                </div>

                <div className="flex gap-3 flex-wrap">
                  {['🧑','👩','👨','🧔','🧓'].map((emoji) => (
                    <button key={emoji} type="button" onClick={() => setFormData(prev => ({ ...prev, avatar: emoji }))}
                      className={`text-2xl p-2 rounded-md border ${formData.avatar === emoji ? 'border-primary-500 bg-primary-50' : 'border-gray-200'}`}>
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Where are you located?</h2>
            <p className="text-slate-600">We use location to match you with nearby requests.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Button variant="outline" onClick={handleUseCurrentLocation} disabled={loading} className="w-full flex items-center gap-2">
                  <FiMapPin /> {loading ? 'Detecting...' : 'Use current location'}
                </Button>

                <div className="mt-3">
                  <Input label="Address (optional)" value={formData.location.address} onChange={(e) => setFormData(prev => ({ ...prev, location: { ...prev.location, address: e.target.value } }))} placeholder="Street, city, state" />
                </div>

                <div className="mt-3 text-sm text-slate-600">
                  <strong>Detected:</strong> {formData.location.address || 'Not set'}
                </div>
              </div>

              <div className="order-first md:order-last">
                {/* small map placeholder - replace with Mapbox/Leaflet later */}
                <div className="w-full h-48 rounded-lg border border-gray-200 bg-gradient-to-br from-white to-slate-50 flex items-center justify-center text-sm text-slate-400">
                  Map preview
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Skills & interests</h2>
            <p className="text-slate-600">Select skills that describe what you do.</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {availableSkills.map(skill => (
                <button key={skill} type="button" onClick={() => toggleSkill(skill)}
                  className={`rounded-md px-3 py-2 text-sm text-left border transition ${formData.skills.includes(skill) ? 'bg-primary-100 border-primary-400 text-primary-800' : 'bg-white border-gray-200 hover:border-gray-300'}`}>
                  {skill}
                </button>
              ))}
            </div>

            <div className="mt-3 border-t pt-3">
              <div className="flex gap-2">
                <Input placeholder="Add a custom skill" value={newSkill} onChange={(e) => setNewSkill(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSkill())} className="flex-1" />
                <Button onClick={addCustomSkill} variant="secondary">Add</Button>
              </div>

              {formData.skills.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {formData.skills.map(s => (
                    <span key={s} className="inline-flex items-center gap-2 bg-primary-100 text-primary-800 px-2.5 py-1 rounded-full text-xs font-medium">
                      {s}
                      <button type="button" onClick={() => removeSkill(s)} aria-label={`Remove ${s}`} className="ml-1 text-xs">✕</button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Notification preferences</h2>
            <p className="text-slate-600">How would you like to stay updated?</p>

            {['push','email','sms'].map(key => (
              <Card key={key} className="p-3">
                <label className="flex items-center justify-between">
                  <div>
                    <strong className="block capitalize">{key}</strong>
                    <span className="text-xs text-slate-600">{key === 'push' ? 'App alerts' : key === 'email' ? 'Digest emails' : 'Text messages'}</span>
                  </div>
                  <input type="checkbox" checked={formData.notifications[key]} onChange={(e) => setFormData(prev => ({ ...prev, notifications: { ...prev.notifications, [key]: e.target.checked }}))} />
                </label>
              </Card>
            ))}

            <Card className="p-3 bg-blue-50 border-blue-200 text-sm text-blue-900">
              You can change these anytime in settings.
            </Card>
          </div>
        );

      case 6:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">You're all set 🎉</h2>
            <p className="text-slate-600">Review your choices and get started.</p>

            <Card className="p-4">
              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-2"><FiCheck /> <strong>Profile:</strong> {user?.displayName}</p>
                <p className="flex items-center gap-2"><FiMapPin /> <strong>Location:</strong> {formData.location.address || 'Not set'}</p>
                <p className="flex items-center gap-2"><FiCheck /> <strong>Skills:</strong> {formData.skills.length} selected</p>
              </div>
            </Card>

            <Card className="p-3">
              <h3 className="font-semibold">Next steps</h3>
              <ul className="text-sm space-y-1 mt-2">
                <li>• Verify your profile</li>
                <li>• Explore nearby requests</li>
                <li>• Start connecting</li>
              </ul>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-50 to-cyan-50">
      <Progress />

      <main className="max-w-3xl mx-auto p-4">
        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <div className="p-6 md:p-8">
            <StepContent />

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button variant="secondary" className="flex-1" onClick={() => step > 1 ? setStep(s => s - 1) : navigate('/login')}>{step === 1 ? 'Back' : 'Previous'}</Button>

              {step < 6 ? (
                <Button variant="primary" className="flex-1" onClick={() => setStep(s => Math.min(6, s + 1))}>Next</Button>
              ) : (
                <Button variant="primary" className="flex-1" onClick={handleComplete} disabled={loading}>{loading ? 'Saving...' : 'Get started'}</Button>
              )}
            </div>

            <div className="mt-4 text-center">
              <button onClick={() => navigate('/home')} className="text-sm text-primary-600 hover:underline">Skip for now</button>
            </div>
          </div>
        </div>
      </main>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};