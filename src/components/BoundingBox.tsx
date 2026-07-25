import React from 'react';
import { BoundingBox as BoundingBoxType } from '../types';

interface BoundingBoxProps {
  box: BoundingBoxType;
  isActive: boolean;
}

export const BoundingBox: React.FC<BoundingBoxProps> = ({ box, isActive }) => {
  if (!isActive) return null;

  return (
    <rect
      x={`${box.x}%`}
      y={`${box.y}%`}
      width={`${box.width}%`}
      height={`${box.height}%`}
      fill="rgba(59, 130, 246, 0.18)"
      stroke="#2563EB"
      strokeWidth="0.8"
      rx="0.5"
      className="transition-all duration-150 ease-in-out drop-shadow-sm"
    />
  );
};
