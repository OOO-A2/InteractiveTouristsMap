import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { CustomMarker, IconType } from '../types/map';
import { ICON_CONFIGS, ZOOM_LEVELS } from '../utils/icons';
import CustomIcon from './CustomIcon';

interface MarkerFormProps {
  position: [number, number];
  isOpen: boolean;
  onClose: () => void;
  onSave: (marker: Omit<CustomMarker, 'id' | 'createdAt'>) => void;
}

const MarkerForm: React.FC<MarkerFormProps> = ({ 
  position, 
  isOpen, 
  onClose, 
  onSave 
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedIcon, setSelectedIcon] = useState<IconType>('pin');
  const [selectedZoom, setSelectedZoom] = useState(8);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      position,
      title: title.trim(),
      description: description.trim(),
      icon: selectedIcon,
      zoomLevel: selectedZoom,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setSelectedIcon('pin');
    setSelectedZoom(8);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Add New Marker
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter marker title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter marker description"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Icon
            </label>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(ICON_CONFIGS).map(([key, config]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedIcon(config.type as IconType)}
                  className={`flex flex-col items-center p-3 border rounded-lg transition-all ${
                    selectedIcon === config.type
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <CustomIcon type={config.type} />
                  <span className="text-xs mt-1 text-gray-600">
                    {config.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Visible at Zoom Level
            </label>
            <select
              value={selectedZoom}
              onChange={(e) => setSelectedZoom(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {ZOOM_LEVELS.map(({ level, label }) => (
                <option key={level} value={level}>
                  {label} (Level {level})
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-black rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Add Marker
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MarkerForm;