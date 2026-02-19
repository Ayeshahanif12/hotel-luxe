import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  glass = false,
  ...props
}) => {
  return (
    <div
      {...props}
      className={`
        rounded-2xl overflow-hidden
        ${
          glass
            ? 'bg-white/10 dark:bg-midnight-900/20 backdrop-blur-xl border border-white/20 dark:border-midnight-700/50'
            : 'bg-white dark:bg-midnight-900 shadow-xl border border-sand-100 dark:border-midnight-800'
        }
        ${hover ? 'transition-all duration-300 hover:shadow-2xl hover:-translate-y-1' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
