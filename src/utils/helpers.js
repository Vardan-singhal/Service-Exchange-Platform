// Distance calculation using Haversine formula
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Mock AI scoring function
export const calculateMatchScore = (listing, userProfile, userLocation) => {
  let score = 0;
  const factors = [];
  
  // Distance factor (0-30 points)
  if (listing.location && userLocation) {
    const distance = calculateDistance(
      userLocation.lat, userLocation.lng,
      listing.location.lat, listing.location.lng
    );
    const distanceScore = Math.max(0, 30 - distance * 2);
    score += distanceScore;
    if (distanceScore > 15) factors.push('Close location');
  }
  
  // Skills match (0-40 points)
  if (listing.skills && userProfile?.skills) {
    const matchedSkills = listing.skills.filter(s => 
      userProfile.skills.includes(s)
    );
    const skillScore = (matchedSkills.length / Math.max(listing.skills.length, 1)) * 40;
    score += skillScore;
    if (matchedSkills.length > 0) factors.push(`${matchedSkills.length} skills match`);
  }
  
  // Rating factor (0-20 points)
  const ratingScore = (listing.rating || 0) * 4;
  score += ratingScore;
  if (ratingScore > 10) factors.push('High rating');
  
  // Availability match (0-10 points)
  if (listing.availability === userProfile?.availability) {
    score += 10;
    factors.push('Matching availability');
  }
  
  return {
    score: Math.round(score),
    factors: factors.slice(0, 3),
  };
};

// Format date
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: d.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined 
  });
};

// Format time ago
export const formatTimeAgo = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const now = new Date();
  const seconds = Math.floor((now - d) / 1000);
  
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(date);
};

// Validate email
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Get geolocation
export const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        reject(error);
      }
    );
  });
};

// localStorage utilities
export const storage = {
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('Storage error:', e);
    }
  },
  getItem: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      console.error('Storage error:', e);
      return null;
    }
  },
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('Storage error:', e);
    }
  },
};

// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

// Clone object
export const clone = (obj) => JSON.parse(JSON.stringify(obj));
