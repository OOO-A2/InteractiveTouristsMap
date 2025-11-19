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

// Major cities of Bosnia and Herzegovina
const MAJOR_CITIES: CustomMarker[] = [
  {
    id: 'city-sarajevo',
    position: [43.8563, 18.4131],
    title: 'Sarajevo',
    description: 'Capital city of Bosnia and Herzegovina',
    icon: 'pin',
    zoomLevel: 8,
    createdAt: new Date()
  },
  {
    id: 'city-banja-luka',
    position: [44.7722, 17.1911],
    title: 'Banja Luka',
    description: 'Second largest city and de facto capital of Republika Srpska',
    icon: 'pin',
    zoomLevel: 8,
    createdAt: new Date()
  },
  {
    id: 'city-tuzla',
    position: [44.5384, 18.6671],
    title: 'Tuzla',
    description: 'Third largest city known for its salt lakes',
    icon: 'pin',
    zoomLevel: 9,
    createdAt: new Date()
  },
  {
    id: 'city-zenica',
    position: [44.2034, 17.9077],
    title: 'Zenica',
    description: 'Fourth largest city and industrial center',
    icon: 'pin',
    zoomLevel: 9,
    createdAt: new Date()
  },
  {
    id: 'city-mostar',
    position: [43.3438, 17.8078],
    title: 'Mostar',
    description: 'Famous for its historic Old Bridge (Stari Most)',
    icon: 'pin',
    zoomLevel: 9,
    createdAt: new Date()
  },
  {
    id: 'city-bihac',
    position: [44.8167, 15.8667],
    title: 'Bihać',
    description: 'City on the banks of Una River',
    icon: 'pin',
    zoomLevel: 10,
    createdAt: new Date()
  },
  {
    id: 'city-brcko',
    position: [44.8728, 18.8083],
    title: 'Brčko',
    description: 'Port city on Sava River',
    icon: 'pin',
    zoomLevel: 10,
    createdAt: new Date()
  }
];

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
  const [markers, setMarkers] = useState<CustomMarker[]>(MAJOR_CITIES);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<[number, number] | null>(null);
  const [currentZoom, setCurrentZoom] = useState(8);
  const [showAllMarkers, setShowAllMarkers] = useState(false);
  const [temporaryMarker, setTemporaryMarker] = useState<[number, number] | null>(null);

  const handleMapClick = (position: [number, number]) => {
    setSelectedPosition(position);
    setTemporaryMarker(position);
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
    setTemporaryMarker(null);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedPosition(null);
    setTemporaryMarker(null);
  };

  // Filter markers based on current zoom level or show all if toggle is enabled
  const visibleMarkers = useMemo(() => {
    if (showAllMarkers) {
      return markers;
    }
    return markers.filter(marker => currentZoom >= marker.zoomLevel);
  }, [markers, currentZoom, showAllMarkers]);

  // Description template based on icon type
  const getDescriptionTemplate = (iconType: IconType): string => {
    const templates = {
      pin: 'Important location worth visiting',
      flag: 'Significant landmark or point of interest',
      star: 'Highly recommended spot with great reviews',
      heart: 'Favorite place with personal significance',
      warning: 'Area requiring caution or special attention',
      info: 'Informational point with historical or cultural context'
    };
    return templates[iconType];
  };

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
            <button
              onClick={() => setShowAllMarkers(!showAllMarkers)}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${showAllMarkers
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              {showAllMarkers ? 'Show Filtered Markers' : 'Show All Markers'}
            </button>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-2 relative">
        <MapContainer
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

          {/* Temporary marker for form preview */}
          {temporaryMarker && (
            <Marker
              position={temporaryMarker}
              icon={createCustomIcon('pin')}
            >
              <Popup>
                <div className="p-2 text-center">
                  <p className="text-sm text-gray-600">New marker preview</p>
                </div>
              </Popup>
            </Marker>
          )}

          {/* Render visible markers with hover-based tooltips */}
          {visibleMarkers.map((marker) => (
            <Marker
              key={marker.id}
              position={marker.position}
              icon={createCustomIcon(marker.icon as IconType)}
              riseOnHover
              eventHandlers={{
                mouseover: (event) => event.target.openPopup(),
              }}
            >
              <Popup className="custom-popup">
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
        </MapContainer>

        {/* Marker Form */}
        {selectedPosition && (
          <MarkerForm
            position={selectedPosition}
            isOpen={isFormOpen}
            onClose={handleCloseForm}
            onSave={handleSaveMarker}
            descriptionTemplate={getDescriptionTemplate}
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
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="text-xs text-gray-600">
              <p>• Hover over markers to see details</p>
              <p>• Click map to add new markers</p>
              <p className={`font-medium ${showAllMarkers ? 'text-green-600' : 'text-gray-600'}`}>
                • {showAllMarkers ? 'Showing all markers' : 'Showing filtered markers'}
              </p>
            </div>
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