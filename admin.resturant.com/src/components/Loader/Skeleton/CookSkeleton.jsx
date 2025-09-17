import React from 'react';

const CookSkeleton = () => {
    return (
        <div>
            <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 gap-6 py-4">
  {[...Array(62)].map((_, index) => (
    <div
      key={index}
      className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 animate-pulse"
    >
      {/* Image Skeleton */}
      <div className="w-full h-20 bg-gray-300"></div>

      {/* Content Skeleton */}
      <div className="p-4 space-y-2">
        {/* Title Skeleton */}
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>

        {/* Price & Rating Skeleton */}
        <div className="flex justify-between">
          <div className="h-4 bg-gray-300 rounded w-1/4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/6"></div>
        </div>

        {/* About Cook Skeleton */}
        <div className="h-10 bg-gray-300 rounded w-full"></div>

        {/* Action Buttons Skeleton */}
        <div className="mt-4 flex justify-between">
          <div className="h-8 w-10 bg-gray-300 rounded"></div>
          <div className="h-8 w-10 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  ))}
</div>

        </div>
    );
};

export default CookSkeleton;