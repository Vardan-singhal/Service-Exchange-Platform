import React, { useState, useEffect } from 'react';
import { MapPin, Loader, X } from 'lucide-react';
import { Button, Card, Loading } from '../common';
import { useFeedStore, useProfileStore } from '../../utils/store';

export const MapView = () => {
  const { listings } = useFeedStore();
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [radius, setRadius] = useState(5); // km
  const [showList, setShowList] = useState(false);

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          setLoading(false);
        },
        (error) => {
          console.error('Geolocation error:', error);
          // Fallback to NYC
          setUserLocation({ lat: 40.7128, lng: -74.0060 });
          setLoading(false);
        }
      );
    }
  }, []);

  const filteredListings = listings.filter(listing => {
    if (!userLocation) return false;
    const lat1 = userLocation.lat * Math.PI / 180;
    const lat2 = listing.location.lat * Math.PI / 180;
    const deltaLat = (listing.location.lat - userLocation.lat) * Math.PI / 180;
    const deltaLon = (listing.location.lng - userLocation.lng) * Math.PI / 180;
    const a = Math.sin(deltaLat/2) * Math.sin(deltaLat/2) +
              Math.cos(lat1) * Math.cos(lat2) *
              Math.sin(deltaLon/2) * Math.sin(deltaLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = 6371 * c;
    return distance <= radius;
  });

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b p-4">
        <h1 className="text-2xl font-bold mb-4">Map View</h1>
        <div className="flex gap-2 items-center">
          <label className="text-sm font-medium">Radius:</label>
          <input
            type="range"
            min="1"
            max="20"
            value={radius}
            onChange={(e) => setRadius(parseInt(e.target.value))}
            className="flex-1"
          />
          <span className="text-sm font-semibold w-12">{radius} km</span>
        </div>
      </div>

      {/* Map Container - Simplified for demo */}
      <div className="flex-1 bg-gray-100 relative overflow-hidden">
        {/* Mock map background */}
        <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-blue-400 mx-auto mb-2 opacity-50" />
            <p className="text-gray-600 mb-4">Interactive map would display here</p>
            <p className="text-sm text-gray-500">In production: Use Mapbox or Leaflet</p>
          </div>
        </div>

        {/* User location marker */}
        {userLocation && (
          <div
            className="absolute w-8 h-8 bg-primary-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center"
            style={{
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        )}

        {/* Listing markers simulation */}
        {filteredListings.map((listing, i) => (
          <div
            key={listing.id}
            className={`absolute w-6 h-6 rounded-full cursor-pointer transition-transform hover:scale-110 ${
              listing.type === 'request' ? 'bg-primary-500' : 'bg-success-500'
            } flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow`}
            style={{
              left: `${(listing.location.lng + 74.0060) * 50 + 20}%`,
              top: `${(40.7128 - listing.location.lat) * 50 + 30}%`,
            }}
            onClick={() => setSelectedMarker(listing)}
          >
            {i + 1}
          </div>
        ))}

        {/* Selected marker details */}
        {selectedMarker && (
          <Card className="absolute bottom-4 left-4 right-4 max-w-md z-10">
            <div className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold line-clamp-1">{selectedMarker.title}</h3>
                  <p className="text-xs text-gray-600">{selectedMarker.category}</p>
                </div>
                <button
                  onClick={() => setSelectedMarker(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-gray-600 mb-3 line-clamp-2">{selectedMarker.description}</p>
              <div className="flex gap-2">
                <Button variant="primary" size="sm" className="flex-1">
                  View Details
                </Button>
                <Button variant="secondary" size="sm" className="flex-1">
                  Message
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Locate me button */}
        <Button
          className="absolute bottom-4 right-4 rounded-full p-3 shadow-lg"
          onClick={() => {
            if (navigator.geolocation) {
              navigator.geolocation.getCurrentPosition((pos) => {
                setUserLocation({
                  lat: pos.coords.latitude,
                  lng: pos.coords.longitude,
                });
              });
            }
          }}
        >
          <MapPin className="w-5 h-5" />
        </Button>
      </div>

      {/* List view toggle */}
      {showList && (
        <div className="bg-white border-t max-h-60 overflow-y-auto">
          <div className="p-4 space-y-2">
            {filteredListings.map(listing => (
              <Card
                key={listing.id}
                className="p-3 cursor-pointer hover:bg-gray-50"
                onClick={() => setSelectedMarker(listing)}
              >
                <p className="font-medium text-sm">{listing.title}</p>
                <p className="text-xs text-gray-600">{listing.category}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Bottom stats */}
      <div className="bg-white border-t p-4 flex justify-between items-center">
        <p className="text-sm font-medium">
          {filteredListings.length} listing{filteredListings.length !== 1 ? 's' : ''} nearby
        </p>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowList(!showList)}
        >
          {showList ? 'Hide List' : 'Show List'}
        </Button>
      </div>
    </div>
  );
};
