// "use client";
// import ChefSkeleton from "@/components/Loader/Skeleton/ChefSkeleton";
// import SectionSkeleton from "@/components/Loader/Skeleton/PageHeaderSkeleton";
// import { deleteChefApi, fetchChefsApi } from "@/features/chefs/services/chefs"; 
// import Link from "next/link";
// import React, { useCallback, useEffect, useState } from "react";
// import { AiFillEdit, AiFillDelete } from "react-icons/ai";
// import { IoCreateOutline } from "react-icons/io5";
// const CardGrid = () => {
//   const [chefs, setChefs] = useState([]);
//   const [loading, setLoading] = useState(false);
//   // data fetch function here
//   const fetchChefs = useCallback(async () => {
//     setLoading(true);
//     const result = await fetchChefsApi();
//     setChefs(result);
//     setLoading(false);
//   }, []);
//   useEffect(() => {
//     fetchChefs();
//   }, []);
//   // delete chef function here 
//   const handleDelete = async(id) =>{
//    const result = await deleteChefApi(id);
//    if(result){
//     fetchChefs();
//    }
//   }
//   // loader show here
//   if (loading) {
//     return (
//       <>
//         <SectionSkeleton />
//         <ChefSkeleton />
//       </>
//     );
//   }
//   return (
//     <>
//       <section className="flex justify-between shadow-md p-4 px-6 rounded-md bg-white mb-3">
//         <h2 className=" font-semibold text-xl text-black">Chefs</h2>
//         <Link href="/chefs/create">
//           <div className="border border-green-500 rounded-full  p-1 w-full">
//             <IoCreateOutline className="text-black" />
//           </div>
//         </Link>
//       </section>
//       <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 gap-6 py-4">
//         {chefs.map((card) => (
//           <div
//             key={card.chef_id}
//             className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
//           >
//             <img
//               src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card?.chef_image}`}
//               alt={card.title}
//               className="w-full h-20 object-fill"
//             />
//             <div className="p-4">
//               <p className=" truncate text-base font-semibold text-gray-800">
//                 {" "}
//                 {card?.title}
//               </p>

//               <div className="mt-4 flex justify-between">
//                 <Link href={`/chefs/edit/${card?.chef_id}`} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition">
//                   <AiFillEdit className="text-lg" />
//                 </Link>
//                 <button onClick={()=>handleDelete(card?.chef_id)} className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition">
//                   <AiFillDelete className="text-lg" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default CardGrid;

import React from 'react';

const HomeLand = () => {
  return (
    <div>
      welccome
    </div>
  );
};

export default HomeLand;