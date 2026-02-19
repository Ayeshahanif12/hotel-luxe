import React, { InputHTMLAttributes, forwardRef, useState } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = '', type, ...props }, ref) => {
    const isPasswordField = type === 'password';
    const [showPassword, setShowPassword] = useState(false);
    const resolvedType = isPasswordField ? (showPassword ? 'text' : 'password') : type;

    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-midnight-900 dark:text-sand-100">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-midnight-400">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            type={resolvedType}
            className={`
              w-full px-4 py-3.5 rounded-lg
              bg-white/50 dark:bg-midnight-900/30
              border-2 border-sand-200 dark:border-midnight-700
              text-midnight-900 dark:text-sand-50
              placeholder:text-midnight-400 dark:placeholder:text-midnight-500
              transition-all duration-300
              focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20
              hover:border-sand-300 dark:hover:border-midnight-600
              ${icon ? 'pl-12' : ''}
              ${isPasswordField ? 'pr-12' : ''}
              ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' : ''}
              ${className}
            `}
            {...props}
          />
          {isPasswordField && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-midnight-500 dark:text-sand-400 hover:text-midnight-700 dark:hover:text-sand-200"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9.27-3.11-11-7 1.01-2.27 2.79-4.13 5-5.27M9.88 9.88A3 3 0 1114.12 14.12M3 3l18 18"
                  />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.27 2.943 9.542 7-1.272 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              )}
            </button>
          )}
        </div>
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 animate-fade-in">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
