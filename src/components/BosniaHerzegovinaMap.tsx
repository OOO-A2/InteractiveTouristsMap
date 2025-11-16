import React, { useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import type { CustomMarker, IconType } from '../types/map';
import CustomIcon from './CustomIcon';
import MarkerForm from './MarkerForm';
import { ICON_CONFIGS } from '../utils/icons';
import { createCustomIcon } from '../utils/customIcons';

// Bosnia and Herzegovina bounds
const BOSNIA_BOUNDS: [[number, number], [number, number]] = [
  [42.55, 15.75], // Southwest coordinates
  [45.35, 19.75]  // Northeast coordinates
];

const DEFAULT_CENTER: [number, number] = [43.9159, 17.6791]; // Approximate center of Bosnia

// Custom hook for map click events
const MapClickHandler: React.FC<{
  onMapClick: (position: [number, number]) => void;
}> = ({ onMapClick }) => {
  useMapEvents({
    click: (e) => {
      onMapClick([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
};

const BosniaHerzegovinaMap: React.FC = () => {
  const [markers, setMarkers] = useState<CustomMarker[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<[number, number] | null>(null);
  const [currentZoom, setCurrentZoom] = useState(8);

  const handleMapClick = (position: [number, number]) => {
    setSelectedPosition(position);
    setIsFormOpen(true);
  };

  const handleSaveMarker = (markerData: Omit<CustomMarker, 'id' | 'createdAt'>) => {
    const newMarker: CustomMarker = {
      ...markerData,
      id: `marker-${Date.now()}`,
      createdAt: new Date(),
    };
    setMarkers(prev => [...prev, newMarker]);
    setIsFormOpen(false);
    setSelectedPosition(null);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedPosition(null);
  };

  // Filter markers based on current zoom level
  const visibleMarkers = useMemo(() => {
    return markers.filter(marker => currentZoom >= marker.zoomLevel);
  }, [markers, currentZoom]);

  return (
    <div className="w-full h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-800">
            Bosnia and Herzegovina Interactive Map
          </h1>
          <p className="text-gray-600 mt-1">
            Click anywhere on the map to add custom markers. Markers appear at different zoom levels.
          </p>
          <div className="mt-2 flex items-center gap-4 text-sm text-gray-700">
            <span>Current Zoom: {currentZoom}</span>
            <span>Visible Markers: {visibleMarkers.length} / {markers.length}</span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-2 relative">
        {<MapContainer
          center={DEFAULT_CENTER}
          zoom={8}
          minZoom={9}
          maxZoom={17}
          className="w-full h-full z-0"
          maxBounds={BOSNIA_BOUNDS}
          maxBoundsViscosity={1.0}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapClickHandler onMapClick={handleMapClick} />

          {/* Update zoom level */}
          <ZoomHandler onZoomChange={setCurrentZoom} />

          {/* Render visible markers */}
          {visibleMarkers.map((marker) => (
            <Marker key={marker.id} position={marker.position} icon={createCustomIcon(marker.icon as IconType)}>
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <div className="flex items-center gap-2 mb-2">
                    <CustomIcon type={marker.icon as IconType} size={20} />
                    <h3 className="font-semibold text-gray-800">{marker.title}</h3>
                  </div>
                  {marker.description && (
                    <p className="text-gray-600 text-sm mb-2">{marker.description}</p>
                  )}
                  <div className="text-xs text-gray-500">
                    <div>Visible at zoom: {marker.zoomLevel}+</div>
                    <div>Added: {marker.createdAt.toLocaleDateString()}</div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>}

        {/* Marker Form */}
        {selectedPosition && (
          <MarkerForm
            position={selectedPosition}
            isOpen={isFormOpen}
            onClose={handleCloseForm}
            onSave={handleSaveMarker}
          />
        )}

        {/* Legend */}
        <div className="z-[1000] absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg max-w-xs">
          <h3 className="font-semibold text-gray-800 mb-2">Icons Legend</h3>
          <div className="space-y-1">
            {Object.entries(ICON_CONFIGS).map(([key, config]) => (
              <div key={key} className="flex items-center gap-2 text-sm">
                <CustomIcon type={config.type as IconType} size={16} />
                <span className="text-gray-700">{config.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Component to track zoom changes
const ZoomHandler: React.FC<{ onZoomChange: (zoom: number) => void }> = ({ onZoomChange }) => {
  const map = useMapEvents({
    zoom: () => {
      onZoomChange(map.getZoom());
    },
  });
  return null;
};

export default BosniaHerzegovinaMap;