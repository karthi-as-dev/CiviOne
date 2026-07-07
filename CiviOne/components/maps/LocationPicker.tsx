'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import type { LatLngExpression } from 'leaflet';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons
if (typeof window !== 'undefined') {
  const L = require('leaflet');
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  });
}

const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);

const useMap = dynamic(
  () => import('react-leaflet').then((mod) => mod.useMap),
  { ssr: false }
) as any;

const useMapEvents = dynamic(
  () => import('react-leaflet').then((mod) => mod.useMapEvents),
  { ssr: false }
) as any;

interface LocationPickerProps {
  onLocationSelect: (location: { latitude: number; longitude: number; address?: string }) => void;
  initialLocation?: { latitude: number; longitude: number };
  height?: string;
  className?: string;
}

export default function LocationPicker({
  onLocationSelect,
  initialLocation,
  height = '400px',
  className = '',
}: LocationPickerProps) {
  const [isClient, setIsClient] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<LatLngExpression | null>(
    initialLocation ? [initialLocation.latitude, initialLocation.longitude] : null
  );
  const [mapCenter, setMapCenter] = useState<LatLngExpression>(
    initialLocation ? [initialLocation.latitude, initialLocation.longitude] : [20.5937, 78.9629]
  );
  const [mapZoom, setMapZoom] = useState(initialLocation ? 13 : 5);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [address, setAddress] = useState<string>('');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleGetCurrentLocation = () => {
    if (typeof window !== 'undefined' && navigator.geolocation) {
      setIsGettingLocation(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const location: LatLngExpression = [latitude, longitude];
          setSelectedLocation(location);
          setMapCenter(location);
          setMapZoom(15);
          setIsGettingLocation(false);
          
          // Reverse geocoding
          reverseGeocode(latitude, longitude);
          
          onLocationSelect({ latitude, longitude });
        },
        (err) => {
          console.error('Geolocation error:', err);
          alert('Unable to get your location. Please select manually on the map.');
          setIsGettingLocation(false);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  const reverseGeocode = async (lat: number, lng: number) => {
    try {
      // Using Nominatim (OpenStreetMap) for reverse geocoding
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const data = await response.json();
      if (data.display_name) {
        setAddress(data.display_name);
        onLocationSelect({ latitude: lat, longitude: lng, address: data.display_name });
      }
    } catch (error) {
      console.error('Reverse geocoding error:', error);
    }
  };

  const handleMapClick = (lat: number, lng: number) => {
    const location: LatLngExpression = [lat, lng];
    setSelectedLocation(location);
    reverseGeocode(lat, lng);
    onLocationSelect({ latitude: lat, longitude: lng });
  };

  if (!isClient) {
    return (
      <div
        className={`flex items-center justify-center bg-muted rounded-lg ${className}`}
        style={{ height }}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-sm text-muted-foreground">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          onClick={handleGetCurrentLocation}
          disabled={isGettingLocation}
          variant="outline"
          size="sm"
        >
          <Navigation className="h-4 w-4 mr-2" />
          {isGettingLocation ? 'Getting location...' : 'Use My Location'}
        </Button>
        
        {selectedLocation && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>
              {Array.isArray(selectedLocation) && 
                `${selectedLocation[0].toFixed(6)}, ${selectedLocation[1].toFixed(6)}`}
            </span>
          </div>
        )}
      </div>

      {address && (
        <div className="text-sm p-2 bg-muted rounded-md">
          <p className="font-semibold">Selected Address:</p>
          <p className="text-muted-foreground">{address}</p>
        </div>
      )}

      <div className="relative" style={{ height }}>
        <MapContainer
          center={mapCenter}
          zoom={mapZoom}
          style={{ height: '100%', width: '100%' }}
          className="rounded-lg z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {selectedLocation && (
            <Marker position={selectedLocation}>
              <Popup>
                <div className="text-sm">
                  <p className="font-semibold">Selected Location</p>
                  <p className="text-xs text-muted-foreground">
                    {Array.isArray(selectedLocation) && 
                      `${selectedLocation[0].toFixed(6)}, ${selectedLocation[1].toFixed(6)}`}
                  </p>
                  {address && (
                    <p className="text-xs text-muted-foreground mt-1">{address}</p>
                  )}
                </div>
              </Popup>
            </Marker>
          )}

          <MapClickHandler onClick={handleMapClick} />
        </MapContainer>

        <div className="absolute bottom-4 left-4 z-[1000] bg-background/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg text-xs">
          <p className="font-semibold">Click anywhere on the map to select location</p>
        </div>
      </div>
    </div>
  );
}

function MapClickHandler({ onClick }: { onClick: (lat: number, lng: number) => void }) {
  const map = useMapEvents({
    click(e: any) {
      onClick(e.latlng.lat, e.latlng.lng);
    },
  });

  return null;
}
