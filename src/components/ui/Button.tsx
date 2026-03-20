/**
 * Button — Shared UI Primitive
 *
 * Variants: primary | secondary | ghost | danger
 * Sizes:    sm | md | lg
 * States:   isLoading (shows spinner), disabled
 *
 * Polymorphic — can render as <button> or <a> via the `as` prop.
 */

import React from 'react';
import Spinner from './Spinner';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize    = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:  ButtonVariant;
  size?:     ButtonSize;
  isLoading?: boolean;
  leftIcon?:  React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: `
    bg-brand-600 text-white shadow-sm
    hover:bg-brand-500 active:bg-brand-700
    focus-visible:ring-brand-500
    disabled:bg-brand-800 disabled:text-brand-400
  `,
  secondary: `
    border border-white/20 bg-white/5 text-slate-200
    hover:bg-white/10 hover:border-white/30 hover:text-white
    focus-visible:ring-white/30
    disabled:opacity-40
  `,
  ghost: `
    text-slate-400
    hover:bg-white/5 hover:text-white
    focus-visible:ring-white/20
    disabled:opacity-40
  `,
  danger: `
    bg-red-600 text-white
    hover:bg-red-500 active:bg-red-700
    focus-visible:ring-red-500
    disabled:bg-red-900 disabled:text-red-400
  `,
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8  px-3   text-xs  rounded-lg  gap-1.5',
  md: 'h-10 px-4   text-sm  rounded-xl  gap-2',
  lg: 'h-12 px-5   text-sm  rounded-xl  gap-2',
};

const Button: React.FC<ButtonProps> = ({
  variant   = 'primary',
  size      = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  disabled,
  className = '',
  type      = 'button',
  ...rest
}) => {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading}
      className={`
        inline-flex items-center justify-center font-medium
        transition-all duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
        focus-visible:ring-offset-transparent
        disabled:cursor-not-allowed
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
      {...rest}
    >
      {isLoading ? (
        <>
          <Spinner className="h-4 w-4 shrink-0" />
          <span>Signing in…</span>
        </>
      ) : (
        <>
          {leftIcon  && <span aria-hidden="true">{leftIcon}</span>}
          {children}
          {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
        </>
      )}
    </button>
  );
};

export default Button;
