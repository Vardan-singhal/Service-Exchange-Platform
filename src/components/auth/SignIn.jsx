import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Toast } from '../common';
import { useAuthStore } from '../../utils/store';
import { isValidEmail } from '../../utils/helpers';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

// NOTE:
// 1) Place two GIFs in your public folder (or serve them from CDN):
//    - /assets/eye-open.gif  (GIF showing eyes open)
//    - /assets/eye-closed.gif (GIF showing eyes closed)
//    Replace paths below if you store them elsewhere.
// 2) Install react-icons if not already: `npm i react-icons`

export const SignIn = () => {
  const navigate = useNavigate();
  const { setUser } = useAuthStore();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // GIFs that react to password visibility
  const openGif = './assets/eye-open.gif';
  const closedGif = './assets/eye-closed.gif';
  const gifSrc = showPassword ? openGif : closedGif;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!isValidEmail(formData.email)) newErrors.email = 'Valid email is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      // Mock auth - in production use a proper provider (Firebase, API, etc.)
      const user = {
        id: Date.now().toString(),
        email: formData.email,
        displayName: formData.email.split('@')[0],
        createdAt: new Date(),
      };

      setUser(user);
      setToast({ type: 'success', message: 'Signed in successfully!' });
      setTimeout(() => navigate('/home'), 1200);
    } catch (error) {
      setToast({ type: 'error', message: error.message || 'Sign in failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-50 to-cyan-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-xl mx-auto rounded-2xl shadow-2xl overflow-hidden ring-1 ring-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: GIF / Illustration */}
          <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-primary-600 to-primary-400 p-6">
            {/* The GIF reacts to password visibility. Keep it small and responsive. */}
            <img
              src={gifSrc}
              alt={showPassword ? 'eyes open' : 'eyes closed'}
              className="w-48 h-48 object-contain transform transition-transform duration-300"
              aria-hidden="true"
            />
          </div>

          {/* Right: Form */}
          <div className="p-6 md:p-10 bg-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-full bg-primary-50 p-2 shadow-sm">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="url(#g)" />
                  <defs>
                    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0" stopColor="#6366F1" />
                      <stop offset="1" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-semibold">Welcome back</h1>
                <p className="text-sm text-slate-500">Sign in to continue to your account</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <label className="block">
                <span className="text-sm text-slate-600 flex items-center gap-2">
                  <FiMail /> Email
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="you@example.com"
                  className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400 transition-shadow ${errors.email ? 'border-red-300' : 'border-slate-200'}`}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <p id="email-error" className="text-xs text-red-600 mt-1">{errors.email}</p>}
              </label>

              {/* Password Field with toggle */}
              <label className="block relative">
                <span className="text-sm text-slate-600 flex items-center gap-2">
                  <FiLock /> Password
                </span>
                <div className="mt-1 flex items-center">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="Enter your password"
                    className={`block w-full rounded-lg border px-3 py-2 pr-12 focus:outline-none focus:ring-2 focus:ring-primary-400 transition-shadow ${errors.password ? 'border-red-300' : 'border-slate-200'}`}
                    aria-invalid={!!errors.password}
                    aria-describedby={errors.password ? 'password-error' : undefined}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-8 text-slate-500 p-1 rounded focus:outline-none focus:ring-2 focus:ring-primary-300"
                  >
                    {showPassword ? <FiEye size={18} /> : <FiEyeOff size={18} />}
                  </button>
                </div>
                {errors.password && <p id="password-error" className="text-xs text-red-600 mt-1">{errors.password}</p>}
              </label>

              <div className="flex justify-between items-center">
                <div />
                <a href="/forgot-password" className="text-sm text-primary-600 hover:underline">Forgot password?</a>
              </div>

              <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </Button>
            </form>

            <div className="mt-4 relative">
              <div className="absolute inset-0 flex items-center" aria-hidden>
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-400">Or continue with</span>
              </div>
            </div>

            <Button type="button" variant="outline" className="w-full flex items-center justify-center gap-2 mb-2 border-none" disabled={loading} >
              
            <FcGoogle size={30} />
              </Button>

            <p className="text-center text-sm text-slate-500 mt-4">
              Don't have an account? <a href="/signup" className="text-primary-600 hover:underline font-medium">Sign up</a>
            </p>

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-sm text-primary-600 hover:underline"
              >
                Continue as Guest
              </button>
            </div>
          </div>
        </div>
      </Card>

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
