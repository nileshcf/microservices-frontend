/**
 * Input — Shared UI Primitive
 *
 * A fully accessible, controlled input component compatible with
 * React Hook Form's `register()` (forwarded ref + spread props).
 *
 * Supports:
 *  - Label, placeholder, error message
 *  - Password toggle (show/hide)
 *  - Disabled state
 *  - Focus glow ring matching brand palette
 */

import React, { forwardRef, useState, useId } from 'react';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?:    string;
  error?:    string;
  hint?:     string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, type = 'text', disabled, className = '', id: propId, ...rest }, ref) => {
    const generatedId              = useId();
    const id                       = propId ?? generatedId;
    const [showPassword, setShowPassword] = useState(false);
    const isPassword               = type === 'password';
    const resolvedType             = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={id}
            className="text-sm font-medium text-slate-300"
          >
            {label}
          </label>
        )}

        <div className="relative">
          <input
            ref={ref}
            id={id}
            type={resolvedType}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
            className={`
              w-full rounded-xl border px-4 py-3 text-sm
              bg-white/[0.06] text-white placeholder:text-slate-500
              transition-all duration-200 outline-none
              ${error
                ? 'border-red-500/60 focus:border-red-500 focus:ring-2 focus:ring-red-500/30'
                : 'border-white/10 focus:border-brand-500/60 focus:ring-2 focus:ring-brand-500/25'
              }
              ${disabled ? 'cursor-not-allowed opacity-50' : ''}
              ${isPassword ? 'pr-11' : ''}
              ${className}
            `}
            {...rest}
          />

          {/* Password visibility toggle */}
          {isPassword && (
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="
                absolute right-3 top-1/2 -translate-y-1/2
                text-slate-400 transition-colors hover:text-slate-200
                focus:outline-none
              "
            >
              {showPassword ? (
                /* Eye-slash icon */
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path fillRule="evenodd" d="M3.28 2.22a.75.75 0 0 0-1.06 1.06l14.5 14.5a.75.75 0 1 0 1.06-1.06l-1.745-1.745a10.029 10.029 0 0 0 3.3-4.38 1.651 1.651 0 0 0 0-1.185A10.004 10.004 0 0 0 9.999 3a9.956 9.956 0 0 0-4.744 1.194L3.28 2.22ZM7.752 6.69l1.092 1.092a2.5 2.5 0 0 1 3.374 3.373l1.091 1.092a4 4 0 0 0-5.557-5.557Z" clipRule="evenodd" />
                  <path d="M10.748 13.93l2.523 2.523a9.987 9.987 0 0 1-3.27.547c-4.258 0-7.64-2.95-8.862-6.382a1.651 1.651 0 0 1 0-1.185 10.035 10.035 0 0 1 1.5-2.674l2.004 2.005a4 4 0 0 0 6.105 5.689Z" />
                </svg>
              ) : (
                /* Eye icon */
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
                  <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 0 1 0-1.186A10.004 10.004 0 0 1 10 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0 1 10 17c-4.257 0-7.893-2.66-9.336-6.41ZM14 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          )}
        </div>

        {/* Validation error */}
        {error && (
          <p id={`${id}-error`} role="alert" className="text-xs text-red-400">
            {error}
          </p>
        )}

        {/* Hint (shown when no error) */}
        {hint && !error && (
          <p id={`${id}-hint`} className="text-xs text-slate-500">
            {hint}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
export default Input;
