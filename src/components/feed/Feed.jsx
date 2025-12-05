import React, { useState, useEffect } from 'react';
import { MapPin, Heart, MessageCircle, Share2, Star } from 'lucide-react';
import { Card, Button, Badge, Avatar, Loading } from '../common';
import { formatTimeAgo, calculateMatchScore, calculateDistance } from '../../utils/helpers';
import { useFeedStore, useProfileStore } from '../../utils/store';

const ListingCard = ({ listing, userProfile, userLocation, onMessage, onApply }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const matchScore = userProfile && userLocation ? 
    calculateMatchScore(listing, userProfile, userLocation) : null;

  const distance = userLocation && listing.location ?
    calculateDistance(userLocation.lat, userLocation.lng, listing.location.lat, listing.location.lng).toFixed(1) : null;

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      {listing.image && (
        <div className="h-48 bg-gray-200 overflow-hidden relative">
          <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
          <Badge variant={listing.type === 'request' ? 'primary' : 'success'} className="absolute top-3 left-3">
            {listing.type === 'request' ? 'Request' : 'Offer'}
          </Badge>
          {matchScore && (
            <div className="absolute top-3 right-3 bg-white rounded-full p-2 flex items-center gap-1 shadow">
              <span className="text-sm font-bold text-primary-600">{matchScore.score}%</span>
              <span className="text-xs text-gray-600">match</span>
            </div>
          )}
        </div>
      )}

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-lg line-clamp-2">{listing.title}</h3>
            <div className="flex items-center gap-1 mt-1">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`text-sm ${i < listing.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                    ★
                  </span>
                ))}
              </div>
              <span className="text-xs text-gray-600">({listing.reviews})</span>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{listing.description}</p>

        {matchScore && matchScore.factors.length > 0 && (
          <div className="mb-3 p-2 bg-primary-50 rounded text-xs text-primary-700">
            <p className="font-medium mb-1">Why this match:</p>
            <ul className="list-disc list-inside space-y-0.5">
              {matchScore.factors.map((factor, i) => (
                <li key={i}>{factor}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          {distance && (
            <>
              <MapPin className="w-4 h-4" />
              <span>{distance} km away</span>
            </>
          )}
          {listing.category && (
            <>
              <span>•</span>
              <Badge variant="gray" className="px-2 py-0.5">{listing.category}</Badge>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 mb-4">
          <Avatar src={listing.userAvatar} name={listing.userName} size="sm" />
          <div className="flex-1">
            <p className="text-sm font-medium">{listing.userName}</p>
            <p className="text-xs text-gray-600">{formatTimeAgo(listing.createdAt)}</p>
          </div>
          {listing.verified && (
            <Badge variant="success" className="text-xs">✓ Verified</Badge>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => onApply(listing)}
            className="flex-1"
          >
            {listing.type === 'request' ? 'Offer Help' : 'Apply'}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onMessage(listing)}
            className="flex-1"
          >
            <MessageCircle className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsBookmarked(!isBookmarked)}
          >
            <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-current text-danger-600' : ''}`} />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export const Feed = () => {
  const { listings, setListings, filter, loading, setLoading } = useFeedStore();
  const { profile } = useProfileStore();
  const [userLocation, setUserLocation] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      });
    }

    // Load mock listings
    setLoading(true);
    setTimeout(() => {
      const mockListings = [
        {
          id: '1',
          title: 'Need help with home painting',
          description: 'I need someone experienced in wall painting for my 2-bedroom apartment.',
          type: 'request',
          category: 'Home Services',
          location: { lat: 40.7128, lng: -74.0060 },
          distance: 2.5,
          rating: 4.5,
          reviews: 12,
          userName: 'Sarah Johnson',
          userAvatar: null,
          verified: true,
          createdAt: new Date(Date.now() - 3600000),
          skills: ['painting', 'interior-design'],
          availability: 'weekend',
          image: 'https://images.unsplash.com/photo-1589939705066-5470ae537aa1?w=500&h=400&fit=crop',
        },
        {
          id: '2',
          title: 'I can help with website design',
          description: 'Experienced web designer offering modern, responsive website design services.',
          type: 'offer',
          category: 'Digital Services',
          location: { lat: 40.7150, lng: -74.0080 },
          distance: 1.8,
          rating: 4.8,
          reviews: 28,
          userName: 'Alex Chen',
          userAvatar: null,
          verified: true,
          createdAt: new Date(Date.now() - 7200000),
          skills: ['web-design', 'ui-ux', 'frontend'],
          availability: 'flexible',
          image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=400&fit=crop',
        },
        {
          id: '3',
          title: 'Looking for English tutoring',
          description: 'Need ESL tutor for daily conversation practice. Available evenings.',
          type: 'request',
          category: 'Education',
          location: { lat: 40.7160, lng: -74.0070 },
          distance: 3.2,
          rating: 4.2,
          reviews: 8,
          userName: 'Maria Garcia',
          userAvatar: null,
          verified: false,
          createdAt: new Date(Date.now() - 86400000),
          skills: ['english', 'teaching'],
          availability: 'evening',
          image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=400&fit=crop',
        },
      ];
      setListings(mockListings);
      setLoading(false);
    }, 500);
  }, []);

  const filteredListings = listings.filter(listing => {
    if (filter.category && listing.category !== filter.category) return false;
    if (filter.type !== 'all' && listing.type !== filter.type) return false;
    if (userLocation) {
      const dist = calculateDistance(
        userLocation.lat, userLocation.lng,
        listing.location.lat, listing.location.lng
      );
      if (dist > filter.distance) return false;
    }
    return true;
  });

  const handleMessage = (listing) => {
    // Navigate to chat
    console.log('Message', listing);
  };

  const handleApply = (listing) => {
    // Show apply modal
    console.log('Apply', listing);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 bg-white border-b z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Nearby Listings</h1>
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                Grid
              </Button>
              <Button
                variant={viewMode === 'list' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                List
              </Button>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {['All', 'Request', 'Offer'].map((type) => (
              <Button
                key={type}
                variant={filter.type === type.toLowerCase() || (type === 'All' && filter.type === 'all') ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => {}}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {loading ? (
          <Loading />
        ) : (
          <>
            <p className="text-sm text-gray-600 mb-4">
              Found {filteredListings.length} listing{filteredListings.length !== 1 ? 's' : ''}
            </p>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredListings.map(listing => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    userProfile={profile}
                    userLocation={userLocation}
                    onMessage={handleMessage}
                    onApply={handleApply}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredListings.map(listing => (
                  <Card key={listing.id} className="p-4">
                    <div className="flex gap-4">
                      {listing.image && (
                        <div className="w-32 h-32 flex-shrink-0 rounded bg-gray-200 overflow-hidden">
                          <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{listing.title}</h3>
                            <Badge variant={listing.type === 'request' ? 'primary' : 'success'}>
                              {listing.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-2">{listing.description}</p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-gray-600">
                            <MapPin className="w-3 h-3" />
                            <span>2.5 km away</span>
                            <span>•</span>
                            <span>{listing.category}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="primary" size="sm">Apply</Button>
                          <Button variant="secondary" size="sm">Message</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
