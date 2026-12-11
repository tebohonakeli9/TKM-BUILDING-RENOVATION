import React from 'react';
import type { ServiceIconId } from '../config/siteConfig';

interface ServiceIconProps {
  id: ServiceIconId;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ id, className = 'w-6 h-6' }) => {
  const baseProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#1B8FDB',
    strokeWidth: 1.85,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'bricklaying':
      return (
        <svg {...baseProps}>
          <rect x="3" y="5" width="18" height="14" rx="1.5" />
          <path d="M3 10h18M3 14.5h18M9 5v5M15 5v5M12 10v4.5M7 14.5V19M17 14.5V19" />
        </svg>
      );
    case 'plastering':
      return (
        <svg {...baseProps}>
          <path d="M4 17h11l5-6H9l-5 6Z" />
          <path d="M12 11V7a2 2 0 0 1 2-2h4" />
          <path d="M4 20h16" />
        </svg>
      );
    case 'tiling':
      return (
        <svg {...baseProps}>
          <rect x="3" y="3" width="8" height="8" rx="1" />
          <rect x="13" y="3" width="8" height="8" rx="1" />
          <rect x="3" y="13" width="8" height="8" rx="1" />
          <rect x="13" y="13" width="8" height="8" rx="1" />
        </svg>
      );
    case 'painting':
      return (
        <svg {...baseProps}>
          <rect x="4" y="4" width="13" height="5" rx="1.5" />
          <path d="M17 6.5h2.5v4L12 12v3" />
          <rect x="10.5" y="15" width="3" height="5" rx="1" />
        </svg>
      );
    case 'roofing':
      return (
        <svg {...baseProps}>
          <path d="M3 12L12 4l9 8" />
          <path d="M5.5 10.5V20h13v-9.5" />
          <path d="M9 12.5h6" />
        </svg>
      );
    case 'ceiling':
      return (
        <svg {...baseProps}>
          <path d="M3 6h18M5 10h14" />
          <path d="M12 10v4" />
          <path d="M8.5 17a3.5 3.5 0 0 1 7 0H8.5Z" />
        </svg>
      );
    case 'flooring':
      return (
        <svg {...baseProps}>
          <path d="M3 8h18M3 12h18M3 16h18" />
          <path d="M8 4v4M16 8v4M10 12v4M15 16v4" />
          <rect x="3" y="4" width="18" height="16" rx="1.5" />
        </svg>
      );
    case 'construction':
      return (
        <svg {...baseProps}>
          <path d="M4 20h16" />
          <path d="M6 20V8l6-4 6 4v12" />
          <path d="M10 20v-5h4v5" />
          <path d="M9.5 10.5h1M13.5 10.5h1" />
        </svg>
      );
    case 'renovations':
      return (
        <svg {...baseProps}>
          <path d="M3 11l9-7 9 7" />
          <path d="M6 9.5V19h12V9.5" />
          <path d="M10 14.5l1.5 1.5L15 12.5" />
        </svg>
      );
    case 'plumbing':
      return (
        <svg {...baseProps}>
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-4.6 4.6a1.5 1.5 0 0 0 2.1 2.1l4.6-4.6a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.1-2.1 2.2-2.2Z" />
        </svg>
      );
    case 'electrical':
      return (
        <svg {...baseProps}>
          <path d="M13 3L6 13h5l-1 8 8-10h-5l0-8Z" />
        </svg>
      );
    case 'welding':
      return (
        <svg {...baseProps}>
          <path d="M5 19l6-6" />
          <path d="M11 13l4-4" />
          <path d="M15 9l4-4" />
          <path d="M14 4v2M19 9h2M17.5 6.5l1.5-1.5M12 7l-1.5-1.5" />
        </svg>
      );
    case 'carpentry':
      return (
        <svg {...baseProps}>
          <path d="M4 17l11-11 4 4-11 11H4v-4Z" />
          <path d="M12 9l3 3M9 12l2 2" />
        </svg>
      );
    case 'gamazine':
      return (
        <svg {...baseProps}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
        </svg>
      );
    case 'maintenance':
    default:
      return (
        <svg {...baseProps}>
          <path d="M4 20h16" />
          <path d="M7 16V9l5-4 5 4v7" />
          <path d="M12 11v5M9.5 13.5h5" />
        </svg>
      );
  }
};
