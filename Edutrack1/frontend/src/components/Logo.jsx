import React from 'react';

const Logo = ({ size = 28, color = 'currentColor', className = '' }) => (
    <svg 
        width={size} 
        height={size} 
        viewBox="0 0 32 32" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ flexShrink: 0 }}
    >
        {/* Outer Hexagon Outline */}
        <path 
            d="M16 2.5L28.5 9.7V22.3L16 29.5L3.5 22.3V9.7L16 2.5Z" 
            stroke={color} 
            strokeWidth="2.5" 
            strokeLinejoin="round" 
        />
        {/* Inner Solid Hexagon (semi-transparent) */}
        <path 
            d="M16 7.5L23 11.5V20.5L16 24.5L9 20.5V11.5L16 7.5Z" 
            fill={color} 
            fillOpacity="0.4"
        />
        {/* Central Tech Core */}
        <circle cx="16" cy="16" r="3" fill={color} />
        {/* Connection Line */}
        <path 
            d="M16 2.5V7.5M16 24.5V29.5M3.5 16H9M23 16H28.5" 
            stroke={color} 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeOpacity="0.5" 
        />
    </svg>
);

export default Logo;
