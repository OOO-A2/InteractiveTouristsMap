import type { IconConfig } from '../types/map';

export const ICON_CONFIGS: Record<string, IconConfig> = {
  pin: { type: 'pin', label: 'Pin', color: 'text-red-500' },
  flag: { type: 'flag', label: 'Flag', color: 'text-green-500' },
  star: { type: 'star', label: 'Star', color: 'text-yellow-500' },
  heart: { type: 'heart', label: 'Heart', color: 'text-pink-500' },
  warning: { type: 'warning', label: 'Warning', color: 'text-orange-500' },
  info: { type: 'info', label: 'Info', color: 'text-blue-500' },
};

export const ZOOM_LEVELS = [
  { level: 6, label: 'Country' },
  { level: 8, label: 'Region' },
  { level: 10, label: 'City' },
  { level: 12, label: 'Town' },
  { level: 14, label: 'Street' },
];