import L from 'leaflet';
import type { IconType } from '../types/map';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export const createCustomIcon = (iconType: IconType): L.DivIcon => {
  const baseClass = "w-8 h-8 flex items-center justify-center rounded-full bg-white border-2 shadow-lg";
  
  const iconConfigs = {
    pin: {
      class: `${baseClass} border-red-500 text-red-500`,
      html: `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" class="transform -translate-y-0.5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3" fill="white"/>
        </svg>
      `
    },
    flag: {
      class: `${baseClass} border-green-500 text-green-500`,
      html: `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor">
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>
        </svg>
      `
    },
    star: {
      class: `${baseClass} border-yellow-500 text-yellow-500`,
      html: `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      `
    },
    heart: {
      class: `${baseClass} border-pink-500 text-pink-500`,
      html: `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      `
    },
    warning: {
      class: `${baseClass} border-orange-500 text-orange-500`,
      html: `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"/>
        </svg>
      `
    },
    info: {
      class: `${baseClass} border-blue-500 text-blue-500`,
      html: `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
      `
    }
  };

  const config = iconConfigs[iconType];

  return L.divIcon({
    html: `
      <div class="${config.class}">
        ${config.html}
      </div>
    `,
    className: 'custom-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};