import React from "react";

const SectionSkeleton = () => {
  return (
    <section className="flex justify-between shadow-md p-4 px-6 rounded-md bg-gray-200 mb-3 animate-pulse">
      {/* Title Skeleton */}
      <div className="h-6 bg-gray-300 rounded w-1/4"></div>
      {/* Button Skeleton */}
      <div className="border border-gray-300 rounded-full p-1 w-10 h-10 flex items-center justify-center">
        <div className="h-6 w-6 bg-gray-300 rounded-full"></div>
      </div>
    </section>
  );
};

export default SectionSkeleton;
