"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const user = {
    propertyName: "The Domain at Mueller",
    userName: "Marcus Rivera",
    userRole: "Leasing Agent"
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] font-outfit text-secondary antialiased flex">
      <Sidebar
        propertyName={user.propertyName}
        userName={user.userName}
        userRole={user.userRole}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 xl:pl-[330px] bg-white">
        <div className="w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-50 max-w-[1500px] mx-auto">
          <div className="">
            <DashboardHeader
              propertyName={user.propertyName}
              userName={user.userName}
              userRole={user.userRole}
              onMenuClick={() => setIsSidebarOpen(true)}
            />
          </div>
        </div>

        <main className="flex-1 w-full max-w-[1500px] mx-auto relative z-0">
          {children}
        </main>
      </div>
    </div>
  );
}
