import React from 'react';

interface CartonMarkProps {
  className?: string;
}

export function CartonMark({ className }: CartonMarkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      viewBox="-62 -91 124 131"
    >
      <g stroke="#173b3b" strokeWidth="1.6" strokeLinejoin="round">
        <path fill="#c5e1d5" d="M-54-51 0-21 0 30 -54 0Z" />
        <path fill="#72a89d" d="M0-21 54-51 54 0 0 30Z" />
        <path fill="#fffdf5" d="M-54-51 0-81 54-51 0-21Z" />
        <path
          fill="#f1b98f"
          stroke="none"
          d="M-33-64 L-20-71 35-41 23-34 Z M23-34 L35-41 35-20 23-13 Z"
        />
        <path d="M-44-12l18 10m-18 -4 12 7" strokeWidth="2" />
        <path d="M-53-50L0-21 53-50" fill="none" />
      </g>
    </svg>
  );
}
