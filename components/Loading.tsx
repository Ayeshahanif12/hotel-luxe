'use client';

import React from 'react';

interface LoadingProps {
  fullScreen?: boolean;
  text?: string;
}

export const Loading: React.FC<LoadingProps> = ({ fullScreen = false, text = 'Loading...' }) => {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative">
        {/* Outer ring */}
        <div className="w-16 h-16 border-4 border-gold-200 dark:border-midnight-700 rounded-full" />
        {/* Spinning ring */}
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-gold-500 rounded-full border-t-transparent animate-spin" />
        {/* Inner icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        </div>
      </div>
      {text && (
        <p className="text-midnight-600 dark:text-sand-300 animate-pulse">{text}</p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        {content}
      </div>
    );
  }

  return (
    <div className="py-12 flex items-center justify-center">
      {content}
    </div>
  );
};

// Skeleton Loader Component
interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({ 
  className = '', 
  variant = 'rectangular',
  width,
  height 
}) => {
  const baseClasses = 'skeleton';
  
  const variantClasses = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={{
        width: width || '100%',
        height: height || (variant === 'text' ? '1rem' : '100%'),
      }}
    />
  );
};

// Card Skeleton
export const CardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-midnight-900 rounded-2xl overflow-hidden shadow-xl border border-sand-100 dark:border-midnight-800">
    <Skeleton height={200} />
    <div className="p-6 space-y-4">
      <Skeleton height={24} width="60%" />
      <Skeleton height={16} />
      <Skeleton height={16} width="80%" />
      <div className="flex gap-2 pt-2">
        <Skeleton width={60} height={28} variant="text" />
        <Skeleton width={60} height={28} variant="text" />
        <Skeleton width={60} height={28} variant="text" />
      </div>
    </div>
  </div>
);

// Room Card Skeleton
export const RoomCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-midnight-900 rounded-2xl overflow-hidden shadow-xl border border-sand-100 dark:border-midnight-800">
    <div className="relative h-72">
      <Skeleton height="100%" />
      <div className="absolute top-4 left-4">
        <Skeleton width={80} height={24} variant="text" />
      </div>
      <div className="absolute top-4 right-4">
        <Skeleton width={80} height={32} variant="text" />
      </div>
    </div>
    <div className="p-6 space-y-4">
      <Skeleton height={28} width="70%" />
      <Skeleton height={16} />
      <Skeleton height={16} width="90%" />
      <div className="flex flex-wrap gap-2">
        <Skeleton width={60} height={24} variant="text" />
        <Skeleton width={60} height={24} variant="text" />
        <Skeleton width={60} height={24} variant="text" />
      </div>
      <div className="flex justify-between pt-4 border-t border-sand-200 dark:border-midnight-700">
        <Skeleton width={80} height={20} />
        <Skeleton width={100} height={40} variant="text" />
      </div>
    </div>
  </div>
);

// Table Row Skeleton
export const TableRowSkeleton: React.FC = () => (
  <div className="flex items-center gap-4 p-4 border-b border-sand-200 dark:border-midnight-700">
    <Skeleton variant="circular" width={48} height={48} />
    <div className="flex-1 space-y-2">
      <Skeleton height={16} width="40%" />
      <Skeleton height={12} width="20%" />
    </div>
    <Skeleton width={80} height={32} variant="text" />
  </div>
);
