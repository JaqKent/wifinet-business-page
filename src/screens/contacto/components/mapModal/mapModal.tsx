import { useState } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

import styles from './styles.module.scss';

interface MapModalProps {
  onClose: () => void;
  onSelectLocation: (coords: { lat: number; lng: number }) => void;
}

const containerStyle = { width: '100%', height: '300px' };
const defaultCenter = { lat: -26.8304, lng: -65.2034 };

export default function MapModal({ onClose, onSelectLocation }: MapModalProps) {
  const [marker, setMarker] = useState<{ lat: number; lng: number } | null>(
    null
  );

  const handleMapClick = (e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      const coords = { lat: e.latLng.lat(), lng: e.latLng.lng() };
      setMarker(coords);
      onSelectLocation(coords);
    }
  };
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  return (
    <div className='modal'>
      <LoadScript googleMapsApiKey={apiKey}>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={defaultCenter}
          zoom={13}
          onClick={handleMapClick}
        >
          {marker && <Marker position={marker} />}
        </GoogleMap>
      </LoadScript>
      <button className={styles.button} type='button' onClick={onClose}>
        Cerrar
      </button>
    </div>
  );
}
