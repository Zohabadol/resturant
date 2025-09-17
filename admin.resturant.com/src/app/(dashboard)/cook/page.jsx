// "use client";
// import CookSkeleton from "@/components/Loader/Skeleton/CookSkeleton";
// import SectionSkeleton from "@/components/Loader/Skeleton/PageHeaderSkeleton";
// import { fetchCookApi, deleteCookApi } from "@/features/cooks/services/cook";
// import Link from "next/link";
// import React, { useCallback, useEffect, useState } from "react";
// import { AiFillDelete, AiFillEdit } from "react-icons/ai";
// import { IoCreateOutline } from "react-icons/io5";

// const CookFood = () => {
//   const [cook, setCook] = useState([]);
//   const [loading, setLoading] = useState(false);
//   // data fetch function here
//   const fetchCook = useCallback(async () => {
//     setLoading(true);
//     const result = await fetchCookApi();
//     setCook(result?.data);
//     setLoading(false);
//   }, []);
//   useEffect(() => {
//     fetchCook();
//   }, []);
//   // delete cook function here
//   const handleDelete = async (id) => {
//     const result = await deleteCookApi(id);
//     if (result) {
//       fetchCook();
//     }
//   };
//   // loader show here
//   if (loading) {
//     return (
//       <>
//         <SectionSkeleton />
//         <CookSkeleton />
//       </>
//     );
//   }
//   console.log(cook, "------------>");
//   return (
//     <div>
//       <section className="flex justify-between shadow-md p-4 px-6 rounded-md bg-white mb-3">
//         <h2 className=" font-semibold text-xl text-black">Chefs</h2>
//         <Link href="/cook/create">
//           <div className="border border-green-500 rounded-full  p-1 w-full">
//             <IoCreateOutline className="text-black" />
//           </div>
//         </Link>
//       </section>
//       <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 gap-6 py-4">
//         {cook.map((card, index) => (
//           <div
//             key={card?.cook_id}
//             className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
//           >
//             {/* Chef Image */}
//             <img
//               src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card?.cook_image}`}
//               alt={card?.cook_name}
//               className="w-full h-20 object-cover"
//             />

//             {/* Chef Details */}
//             <div className="p-4 space-y-2">
//               {/* Chef Name */}
//               <p className="truncate text-base font-semibold text-gray-800">
//                 {card?.cook_name}
//               </p>

//               {/* Price & Rating Section */}
//               <div className="flex justify-between text-sm text-gray-600">
//                 <span className="font-medium">💰 Price: ${card?.price}</span>
//                 <span className="font-medium">⭐ {card?.rating}/5</span>
//               </div>

//               {/* About Cook (Short Description) */}
//               <p className="text-sm text-gray-500 line-clamp-2">
//                 {card?.about_cook}
//               </p>

//               {/* Action Buttons */}
//               <div className="mt-4 flex justify-between">
//                 <Link
//                   href={`/cook/edit/${card?.cook_id}`}
//                   className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition"
//                 >
//                   <AiFillEdit className="text-lg" />
//                 </Link>

//                 <button
//                   onClick={() => handleDelete(card?.cook_id)}
//                   className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition"
//                 >
//                   <AiFillDelete className="text-lg" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//       ;
//     </div>
//   );
// };

// export default CookFood;

import React from 'react';

const HomeLand = () => {
  return (
    <div>
      welcome to run
    </div>
  );
};

export default HomeLand;
