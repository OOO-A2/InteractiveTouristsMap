import React, { type JSX } from 'react';
import { 
  MapPin, 
  Flag, 
  Star, 
  Heart, 
  AlertTriangle, 
  Info 
} from 'lucide-react';
import type { IconType } from '../types/map';
import { ICON_CONFIGS } from '../utils/icons';

interface CustomIconProps {
  type: IconType;
  size?: number;
  className?: string;
}

const CustomIcon: React.FC<CustomIconProps> = ({ 
  type, 
  size = 24, 
  className = '' 
}) => {
  const iconProps = { size, className: `${ICON_CONFIGS[type].color} ${className}` };
  
  const icons: Record<IconType, JSX.Element> = {
    pin: <MapPin {...iconProps} />,
    flag: <Flag {...iconProps} />,
    star: <Star {...iconProps} />,
    heart: <Heart {...iconProps} />,
    warning: <AlertTriangle {...iconProps} />,
    info: <Info {...iconProps} />,
  };

  return icons[type];
};

export default CustomIcon;