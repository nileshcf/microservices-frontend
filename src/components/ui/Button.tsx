/**
 * Button — Shared UI Primitive (Nike-Style)
 *
 * Variants: primary | secondary | ghost | danger
 * Sizes:    sm | md | lg
 * States:   isLoading (shows spinner), disabled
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
    bg-brand-950 text-white
    hover:bg-brand-800 active:bg-black
    focus-visible:ring-brand-950
    disabled:bg-brand-300 disabled:text-brand-500
  `,
  secondary: `
    border-2 border-brand-950 bg-transparent text-brand-950
    hover:bg-brand-950 hover:text-white
    focus-visible:ring-brand-950
    disabled:border-brand-300 disabled:text-brand-400
  `,
  ghost: `
    text-brand-950 bg-transparent
    hover:bg-brand-100
    focus-visible:ring-brand-500
    disabled:text-brand-400
  `,
  danger: `
    bg-accent text-white
    hover:bg-accent-hover active:bg-red-700
    focus-visible:ring-accent
    disabled:bg-red-200 disabled:text-red-400
  `,
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9  px-5  text-xs   rounded-full gap-1.5',
  md: 'h-11 px-7  text-sm   rounded-full gap-2',
  lg: 'h-14 px-10 text-base rounded-full gap-2.5',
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
        inline-flex items-center justify-center font-semibold tracking-wide uppercase
        transition-all duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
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
          <span>Loading…</span>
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
