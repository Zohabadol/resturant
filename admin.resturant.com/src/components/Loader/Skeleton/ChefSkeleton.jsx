import React from "react";
import { AiFillEdit, AiFillDelete } from "react-icons/ai";

const ChefSkeleton = () => {
  const skeletonArray = Array.from({ length: 12 });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {skeletonArray.map((_, index) => (
        <div
          key={index}
          className="bg-gray-200 animate-pulse shadow-md rounded-lg overflow-hidden"
        >
          <div className="w-full h-52 bg-gray-300"></div>
          <div className="p-4">
            <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="flex justify-between">
              <div className="h-10 bg-gray-300 rounded w-20"></div>
              <div className="h-10 bg-gray-300 rounded w-20"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChefSkeleton;
