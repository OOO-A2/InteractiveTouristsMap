export interface CustomMarker {
  id: string;
  position: [number, number];
  title: string;
  description: string;
  zoomLevel: number;
  icon: string;
  createdAt: Date;
}

export type IconType = 'pin' | 'flag' | 'star' | 'heart' | 'warning' | 'info';

export interface IconConfig {
  type: IconType;
  label: string;
  color: string;
}