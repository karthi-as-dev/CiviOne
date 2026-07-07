'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import type { LatLngExpression } from 'leaflet';
import { Badge } from '@/components/ui/badge';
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

interface ServiceLocation {
  _id: string;
  name: string;
  category: 'hospital' | 'police' | 'municipality' | 'government' | 'other';
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  phone?: string;
  hours?: string;
  description?: string;
}

interface ServiceLocationMapProps {
  services: ServiceLocation[];
  height?: string;
  className?: string;
  onServiceClick?: (service: ServiceLocation) => void;
  center?: LatLngExpression;
  zoom?: number;
}

export default function ServiceLocationMap({
  services,
  height = '500px',
  className = '',
  onServiceClick,
  center = [20.5937, 78.9629],
  zoom = 5,
}: ServiceLocationMapProps) {
  const [isClient, setIsClient] = useState(false);
  const [L, setL] = useState<any>(null);
  const [mapCenter, setMapCenter] = useState<LatLngExpression>(center);
  const [mapZoom, setMapZoom] = useState(zoom);

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined') {
      import('leaflet').then((leaflet) => setL(leaflet));
    }
  }, []);

  useEffect(() => {
    // Auto-center on services if available
    if (services.length > 0 && services[0].location) {
      const firstService = services.find(s => s.location);
      if (firstService?.location) {
        setMapCenter([firstService.location.latitude, firstService.location.longitude]);
        setMapZoom(10);
      }
    }
  }, [services]);

  const getMarkerIcon = (category: string) => {
    if (!L) return undefined;

    const iconConfig: Record<string, { color: string; emoji: string }> = {
      hospital: { color: '#EF4444', emoji: '🏥' },
      police: { color: '#3B82F6', emoji: '👮' },
      municipality: { color: '#10B981', emoji: '🏛️' },
      government: { color: '#F59E0B', emoji: '🏢' },
      other: { color: '#6B7280', emoji: '📍' },
    };

    const config = iconConfig[category] || iconConfig.other;

    return new L.DivIcon({
      html: `
        <div style="
          background-color: ${config.color};
          width: 36px;
          height: 36px;
          border-radius: 50% 50% 50% 0;
          border: 3px solid white;
          transform: rotate(-45deg);
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="
            transform: rotate(45deg);
            font-size: 20px;
            line-height: 1;
          ">${config.emoji}</div>
        </div>
      `,
      className: 'custom-service-marker',
      iconSize: [36, 48],
      iconAnchor: [18, 48],
      popupAnchor: [0, -48],
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      hospital: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      police: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      municipality: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      government: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      other: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
    };
    return colors[category] || colors.other;
  };

  if (!isClient) {
    return (
      <div
        className={`flex items-center justify-center bg-muted rounded-lg ${className}`}
        style={{ height }}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-sm text-muted-foreground">Loading services map...</p>
        </div>
      </div>
    );
  }

  const servicesWithLocation = services.filter((s) => s.location?.latitude && s.location?.longitude);

  if (servicesWithLocation.length === 0) {
    return (
      <div
        className={`flex items-center justify-center bg-muted rounded-lg ${className}`}
        style={{ height }}
      >
        <div className="text-center text-muted-foreground p-4">
          <p className="font-semibold">No Location Data</p>
          <p className="text-sm">Services without location information cannot be displayed on the map.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} style={{ height }}>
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

        {servicesWithLocation.map((service) => (
          <Marker
            key={service._id}
            position={[service.location!.latitude, service.location!.longitude]}
            icon={getMarkerIcon(service.category)}
            eventHandlers={{
              click: () => {
                if (onServiceClick) {
                  onServiceClick(service);
                }
              },
            }}
          >
            <Popup>
              <div className="min-w-[250px] p-2">
                <h3 className="font-semibold text-sm mb-2">{service.name}</h3>
                <div className="space-y-2">
                  <Badge className={`text-xs ${getCategoryColor(service.category)}`}>
                    {service.category}
                  </Badge>
                  {service.description && (
                    <p className="text-xs text-muted-foreground">{service.description}</p>
                  )}
                  {service.location?.address && (
                    <p className="text-xs">
                      <span className="font-semibold">📍 Address:</span> {service.location.address}
                    </p>
                  )}
                  {service.phone && (
                    <p className="text-xs">
                      <span className="font-semibold">📞 Phone:</span> {service.phone}
                    </p>
                  )}
                  {service.hours && (
                    <p className="text-xs">
                      <span className="font-semibold">🕐 Hours:</span> {service.hours}
                    </p>
                  )}
                  {onServiceClick && (
                    <button
                      onClick={() => onServiceClick(service)}
                      className="text-xs text-primary hover:underline mt-2"
                    >
                      View Details →
                    </button>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 z-[1000] bg-background/95 backdrop-blur-sm p-3 rounded-lg shadow-lg text-xs space-y-1">
        <p className="font-semibold mb-2">Service Types:</p>
        <div className="flex items-center gap-2">
          <span className="text-base">🏥</span>
          <span>Hospital</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-base">👮</span>
          <span>Police</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-base">🏛️</span>
          <span>Municipality</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-base">🏢</span>
          <span>Government</span>
        </div>
      </div>
    </div>
  );
}
