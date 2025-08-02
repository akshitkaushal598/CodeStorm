// Simple Google Map component for selecting a location
import React, { useRef, useState } from 'react';
import {
  GoogleMap,
  useLoadScript,
  Marker
} from '@react-google-maps/api';

const mapContainerStyle = {
  width: '100%',
  height: '400px'
};

const center = {
  lat: 28.6139,  // Default latitude (New Delhi)
  lng: 77.2090   // Default longitude
};

const SimpleMap: React.FC = () => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  });

  const [marker, setMarker] = useState<{ lat: number; lng: number } | null>(null);

  const onMapClick = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      setMarker({
        lat: event.latLng.lat(),
        lng: event.latLng.lng()
      });
    }
  };

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading Maps...</div>;

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      zoom={10}
      center={marker || center}
      onClick={onMapClick}
    >
      {marker && <Marker position={marker} draggable={true} />}
    </GoogleMap>
  );
};

export default SimpleMap;

