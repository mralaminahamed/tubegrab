import React from 'react';

interface AppLogoProps {
  className?: string;
  size?: number | string;
  width?: number | string;
  height?: number | string;
}

export const AppLogo: React.FC<AppLogoProps> = ({ className = '', size, width, height }) => {
  const logoSize = size || 512;
  const logoWidth = width || logoSize;
  const logoHeight = height || logoSize;

  return (
    <svg
      width={logoWidth}
      height={logoHeight}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="TubeGrab Logo"
    >
      <defs>
        <radialGradient id="bgGradient" cx="0.3" cy="0.3" r="0.8">
          <stop offset="0%" style={{ stopColor: '#FF0000', stopOpacity: 1 }} />
          <stop offset="70%" style={{ stopColor: '#CC0000', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#990000', stopOpacity: 1 }} />
        </radialGradient>

        <linearGradient id="playGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#F0F0F0', stopOpacity: 1 }} />
        </linearGradient>

        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="4" dy="4" stdDeviation="8" floodColor="#000000" floodOpacity="0.3" />
        </filter>

        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx="256" cy="256" r="240" fill="url(#bgGradient)" filter="url(#shadow)" />

      <circle cx="200" cy="180" r="60" fill="#FF4444" fillOpacity="0.3" />

      <g transform="translate(256, 256)">
        <circle cx="0" cy="0" r="80" fill="#FFFFFF" fillOpacity={0.95} filter="url(#glow)" />

        <path d="M-25,-35 L35,0 L-25,35 Z" fill="url(#playGradient)" filter="url(#glow)" />

        <path d="M-20,-30 L25,-5 L-20,30 Z" fill="#E0E0E0" fillOpacity={0.3} />
      </g>

      <g transform="translate(256, 256)">
        <rect x="-2" y="-60" width="4" height="80" fill="#FFFFFF" rx="2" filter="url(#glow)" />

        <polygon points="-8,-60 0,-75 8,-60" fill="#FFFFFF" filter="url(#glow)" />

        <rect x="-12" y="20" width="24" height="3" fill="#FFFFFF" rx="1.5" filter="url(#glow)" />
      </g>

      <circle
        cx="256"
        cy="256"
        r="240"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeOpacity={0.2}
      />
    </svg>
  );
};
