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

  // Mock user data
  const user = {
    propertyName: "The Domain at Mueller",
    userName: "Marcus Rivera",
    userRole: "Leasing Agent"
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] font-outfit text-secondary antialiased flex">
      {/* Sidebar - Now handles its own responsive visibility based on isOpen */}
      <Sidebar 
        propertyName={user.propertyName}
        userName={user.userName}
        userRole={user.userRole}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 xl:pl-[330px]">
        <DashboardHeader 
          propertyName={user.propertyName}
          userName={user.userName}
          userRole={user.userRole}
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <main className="flex-1 w-full relative z-0">
          {children}
        </main>
      </div>
    </div>
  );
}
