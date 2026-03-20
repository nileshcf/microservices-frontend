/**
 * Spinner — Shared UI Primitive
 *
 * Accessible SVG spinner. Size is controlled via Tailwind className (e.g. h-5 w-5).
 */

import React from 'react';

interface SpinnerProps {
  className?: string;
  label?:     string;
}

const Spinner: React.FC<SpinnerProps> = ({
  className = 'h-5 w-5',
  label     = 'Loading…',
}) => (
  <svg
    className={`animate-spin ${className}`}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-label={label}
    role="status"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4Z"
    />
  </svg>
);

export default Spinner;
