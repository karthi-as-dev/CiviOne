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

// Use MarkerClusterGroup for clustering markers
const MarkerClusterGroup = dynamic(
  () => import('react-leaflet-cluster'),
  { ssr: false }
);

interface Complaint {
  _id: string;
  title: string;
  category: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'rejected';
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  createdAt: string;
  priority?: 'low' | 'medium' | 'high';
}

interface ComplaintMapProps {
  complaints: Complaint[];
  height?: string;
  className?: string;
  onComplaintClick?: (complaint: Complaint) => void;
  showClustering?: boolean;
  center?: LatLngExpression;
  zoom?: number;
}

export default function ComplaintMap({
  complaints,
  height = '500px',
  className = '',
  onComplaintClick,
  showClustering = true,
  center = [20.5937, 78.9629],
  zoom = 5,
}: ComplaintMapProps) {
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
    // Auto-center on complaints if available
    if (complaints.length > 0 && complaints[0].location) {
      const firstComplaint = complaints.find(c => c.location);
      if (firstComplaint?.location) {
        setMapCenter([firstComplaint.location.latitude, firstComplaint.location.longitude]);
        setMapZoom(10);
      }
    }
  }, [complaints]);

  const getMarkerIcon = (complaint: Complaint) => {
    if (!L) return undefined;

    const colors: Record<string, string> = {
      pending: '#FFA500',     // Orange
      in_progress: '#3B82F6', // Blue
      resolved: '#10B981',    // Green
      rejected: '#EF4444',    // Red
    };

    const color = colors[complaint.status] || '#6B7280';

    return new L.DivIcon({
      html: `
        <div style="
          background-color: ${color};
          width: 30px;
          height: 30px;
          border-radius: 50% 50% 50% 0;
          border: 3px solid white;
          transform: rotate(-45deg);
          box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        ">
          <div style="
            transform: rotate(45deg);
            text-align: center;
            line-height: 24px;
            color: white;
            font-size: 16px;
          ">!</div>
        </div>
      `,
      className: 'custom-marker-icon',
      iconSize: [30, 42],
      iconAnchor: [15, 42],
      popupAnchor: [0, -42],
    });
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-orange-500',
      in_progress: 'bg-blue-500',
      resolved: 'bg-green-500',
      rejected: 'bg-red-500',
    };
    return colors[status] || 'bg-gray-500';
  };

  const getPriorityColor = (priority?: string) => {
    const colors: Record<string, string> = {
      low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    };
    return colors[priority || 'low'];
  };

  if (!isClient) {
    return (
      <div
        className={`flex items-center justify-center bg-muted rounded-lg ${className}`}
        style={{ height }}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-sm text-muted-foreground">Loading complaints map...</p>
        </div>
      </div>
    );
  }

  const complaintsWithLocation = complaints.filter((c) => c.location?.latitude && c.location?.longitude);

  if (complaintsWithLocation.length === 0) {
    return (
      <div
        className={`flex items-center justify-center bg-muted rounded-lg ${className}`}
        style={{ height }}
      >
        <div className="text-center text-muted-foreground p-4">
          <p className="font-semibold">No Location Data</p>
          <p className="text-sm">Complaints without location information cannot be displayed on the map.</p>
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

        {showClustering ? (
          <MarkerClusterGroup
            chunkedLoading
            showCoverageOnHover={false}
            maxClusterRadius={60}
          >
            {complaintsWithLocation.map((complaint) => (
              <Marker
                key={complaint._id}
                position={[complaint.location!.latitude, complaint.location!.longitude]}
                icon={getMarkerIcon(complaint)}
                eventHandlers={{
                  click: () => {
                    if (onComplaintClick) {
                      onComplaintClick(complaint);
                    }
                  },
                }}
              >
                <Popup>
                  <div className="min-w-[250px] p-2">
                    <h3 className="font-semibold text-sm mb-2">{complaint.title}</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {complaint.category}
                        </Badge>
                        <Badge className={`text-xs ${getStatusColor(complaint.status)} text-white`}>
                          {complaint.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      {complaint.priority && (
                        <Badge className={`text-xs ${getPriorityColor(complaint.priority)}`}>
                          {complaint.priority} priority
                        </Badge>
                      )}
                      {complaint.location?.address && (
                        <p className="text-xs text-muted-foreground">
                          📍 {complaint.location.address}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        📅 {new Date(complaint.createdAt).toLocaleDateString()}
                      </p>
                      {onComplaintClick && (
                        <button
                          onClick={() => onComplaintClick(complaint)}
                          className="text-xs text-primary hover:underline"
                        >
                          View Details →
                        </button>
                      )}
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MarkerClusterGroup>
        ) : (
          <>
            {complaintsWithLocation.map((complaint) => (
              <Marker
                key={complaint._id}
                position={[complaint.location!.latitude, complaint.location!.longitude]}
                icon={getMarkerIcon(complaint)}
                eventHandlers={{
                  click: () => {
                    if (onComplaintClick) {
                      onComplaintClick(complaint);
                    }
                  },
                }}
              >
                <Popup>
                  <div className="min-w-[250px] p-2">
                    <h3 className="font-semibold text-sm mb-2">{complaint.title}</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {complaint.category}
                        </Badge>
                        <Badge className={`text-xs ${getStatusColor(complaint.status)} text-white`}>
                          {complaint.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      {complaint.priority && (
                        <Badge className={`text-xs ${getPriorityColor(complaint.priority)}`}>
                          {complaint.priority} priority
                        </Badge>
                      )}
                      {complaint.location?.address && (
                        <p className="text-xs text-muted-foreground">
                          📍 {complaint.location.address}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        📅 {new Date(complaint.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </>
        )}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 z-[1000] bg-background/95 backdrop-blur-sm p-3 rounded-lg shadow-lg text-xs space-y-1">
        <p className="font-semibold mb-2">Status Legend:</p>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-500"></div>
          <span>Pending</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span>In Progress</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span>Resolved</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span>Rejected</span>
        </div>
      </div>
    </div>
  );
}
