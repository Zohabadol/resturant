"use client";
import React from "react";
import { IoIosList } from "react-icons/io";
import { MdOutlinePhotoCamera } from "react-icons/md";

const EditChefSkeletonForm = () => {
  return (
    <div>
       
      {/* Form Section Skeleton */}
      <section className="py-4 flex justify-center text-gray-700">
        <div className="shadow-md md:w-2/4 p-4 space-y-4">
          {/* Chef Name Input Skeleton */}
          <div className="space-y-2">
            <div className="bg-gray-300 h-4 w-24 rounded"></div>
            <div className="bg-gray-200 h-10 w-full rounded"></div>
          </div>

          {/* Image Update Skeleton */}
          <div className="space-y-2">
            <div className="bg-gray-300 h-4 w-32 rounded"></div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="rounded-full bg-gray-200 w-36 h-36"></div>
                <span className="absolute right-4 bottom-3 rounded-full bg-gray-400 p-2">
                  <MdOutlinePhotoCamera />
                </span>
              </div>
            </div>
          </div>

          {/* Submit Button Skeleton */}
          <div>
            <div className="bg-gray-300 h-10 w-full rounded"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EditChefSkeletonForm;
