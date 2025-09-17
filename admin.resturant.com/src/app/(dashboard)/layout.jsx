"use client";
import React, { useEffect, useState } from "react";
import { Header } from "@/components/Header/Header";
import Sidebar from "@/components/Sidebar/Sidebar";
import { getToken } from "@/utils/helpers";
import { useRouter } from "next/navigation";

const DashboardLayout = ({ children }) => {
  const router = useRouter();
  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push("/");
    }
  }, []);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="bg-gray-200">
      <div className="flex h-screen overflow-hidden">
        {/* sidbar start  */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
          {/* Header start  */}
          <Header  sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          <main>
            <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
