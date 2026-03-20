/**
 * AuthErrorBanner
 *
 * Renders a dismissible error banner when the server returns an error
 * (e.g., "Bad credentials", "Account locked").
 *
 * Receives the error message as a prop — it does not read from Redux directly
 * so it remains a pure, testable presentational component.
 */

import React from 'react';

interface AuthErrorBannerProps {
  message: string;
  onDismiss?: () => void;
}

const AuthErrorBanner: React.FC<AuthErrorBannerProps> = ({ message, onDismiss }) => {
  return (
    <div
      role="alert"
      className="
        flex items-start gap-3 rounded-xl border border-red-200
        bg-red-50 px-4 py-3 text-sm text-red-700
        animate-fade-up
      "
    >
      {/* Error icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M18 10A8 8 0 1 1 2 10a8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
          clipRule="evenodd"
        />
      </svg>

      <span className="flex-1 leading-relaxed">{message}</span>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss error"
          className="
            -mr-1 rounded p-0.5 text-red-400
            transition-colors hover:text-red-600
            focus:outline-none focus:ring-2 focus:ring-red-400
          "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default AuthErrorBanner;
