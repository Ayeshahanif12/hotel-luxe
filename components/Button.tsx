import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-medium rounded-lg transition-all duration-300
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    relative overflow-hidden group
  `;

  const variants = {
    primary: `
      bg-gradient-to-r from-gold-600 to-gold-500
      text-white shadow-lg shadow-gold-500/30
      hover:shadow-xl hover:shadow-gold-500/40 hover:scale-[1.02]
      focus:ring-gold-500
      before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/0 before:via-white/20 before:to-white/0
      before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700
    `,
    secondary: `
      bg-midnight-800 text-white shadow-lg
      hover:bg-midnight-700 hover:shadow-xl hover:scale-[1.02]
      focus:ring-midnight-500
    `,
    outline: `
      border-2 border-midnight-800 dark:border-sand-200
      text-midnight-800 dark:text-sand-200
      hover:bg-midnight-800 hover:text-white dark:hover:bg-sand-200 dark:hover:text-midnight-900
      focus:ring-midnight-500
    `,
    ghost: `
      text-midnight-700 dark:text-sand-300
      hover:bg-midnight-100 dark:hover:bg-midnight-800
      focus:ring-midnight-500
    `,
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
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
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {icon && !loading && icon}
      {children}
    </button>
  );
};
